import type { SpindleAPI } from "lumiverse-spindle-types";
import { createSeedState, normalizeState } from "./shared/state.js";
import type {
  BackendToFrontendMessage,
  FrontendToBackendMessage,
  SpellBookState,
} from "./shared/types.js";

declare const spindle: SpindleAPI;

const EXTENSION_TAG = "[Spell Book]";
const STATE_FILE = "spell-book-state.json";

export async function generateBackendUuid(
  api: SpindleAPI = spindle,
  version: "v4" | "v7" = "v7",
): Promise<string> {
  if (!api.uuid || (api.host?.capabilities?.["uuid-v1"] ?? 0) < 1) {
    throw new Error(`${EXTENSION_TAG} Requires Lumiverse host capability 'uuid-v1'.`);
  }
  return version === "v4" ? await api.uuid.v4() : await api.uuid.v7();
}

async function readUserState(api: SpindleAPI, userId: string): Promise<SpellBookState | null> {
  if (api.userStorage?.getJson) {
    return await api.userStorage.getJson<SpellBookState | null>(STATE_FILE, {
      fallback: null,
      userId,
    });
  }
  return await api.storage.getJson<SpellBookState | null>(`${userId}/${STATE_FILE}`, {
    fallback: null,
  });
}

async function writeUserState(api: SpindleAPI, userId: string, state: SpellBookState): Promise<void> {
  if (api.userStorage?.setJson) {
    await api.userStorage.setJson(STATE_FILE, state, { indent: 2, userId });
    return;
  }
  await api.storage.setJson(`${userId}/${STATE_FILE}`, state, { indent: 2 });
}

export function registerSpellBookBackend(api: SpindleAPI = spindle): () => void {
  const userStateCache = new Map<string, SpellBookState>();

  async function ensureState(userId: string): Promise<SpellBookState> {
    const cached = userStateCache.get(userId);
    if (cached) return cached;

    const stored = await readUserState(api, userId);
    if (stored) {
      // Pre-allocate fallback IDs asynchronously if any record is missing an ID
      const fallbackIds: string[] = [];
      for (let i = 0; i < 8; i++) {
        fallbackIds.push(await generateBackendUuid(api, "v7"));
      }
      let cursor = 0;
      const normalized = normalizeState(stored, () => {
        const id = fallbackIds[cursor++];
        if (!id) {
          throw new Error(`${EXTENSION_TAG} Unexpectedly exhausted preallocated UUIDs during normalization.`);
        }
        return id;
      });
      if (normalized) {
        userStateCache.set(userId, normalized);
        return normalized;
      }
    }

    const seeded = await createSeedState(() => generateBackendUuid(api, "v7"));
    await writeUserState(api, userId, seeded);
    userStateCache.set(userId, seeded);
    return seeded;
  }

  function reply(
    userId: string,
    payload: BackendToFrontendMessage,
    frontendSessionId?: string,
  ): void {
    const supportsSessionRouting =
      (api.host?.capabilities?.["frontend-session-routing-v1"] ?? 0) >= 1;
    if (frontendSessionId && supportsSessionRouting) {
      api.sendToFrontend(payload, userId, { frontendSessionId });
    } else {
      api.sendToFrontend(payload, userId);
    }
  }

  const unsubMessages = api.onFrontendMessage(
    async (rawMsg: unknown, userId: string, frontendSessionId?: string) => {
      if (!rawMsg || typeof rawMsg !== "object") return;
      const msg = rawMsg as FrontendToBackendMessage;

      try {
        switch (msg.type) {
          case "spellbook:load": {
            const state = await ensureState(userId);
            reply(
              userId,
              { type: "spellbook:state", state, requestId: msg.requestId },
              frontendSessionId,
            );
            break;
          }

          case "spellbook:save": {
            const fallbackIds: string[] = [];
            for (let i = 0; i < 8; i++) {
              fallbackIds.push(await generateBackendUuid(api, "v7"));
            }
            let cursor = 0;
            const normalized = normalizeState(msg.state, () => {
              const id = fallbackIds[cursor++];
              if (!id) {
                throw new Error(`${EXTENSION_TAG} Exhausted UUID pool while normalizing save payload.`);
              }
              return id;
            });

            if (!normalized) {
              reply(
                userId,
                {
                  type: "spellbook:error",
                  message: "Invalid Spell Book state payload.",
                  requestId: msg.requestId,
                },
                frontendSessionId,
              );
              return;
            }

            await writeUserState(api, userId, normalized);
            userStateCache.set(userId, normalized);

            // Broadcast to ALL connected documents for this user (Drawer, main window, Desktop pop-outs)
            api.sendToFrontend(
              {
                type: "spellbook:state",
                state: normalized,
                requestId: msg.requestId,
                sourceClientId: msg.clientId,
              } satisfies BackendToFrontendMessage,
              userId,
            );
            break;
          }

          case "spellbook:reset": {
            const seeded = await createSeedState(() => generateBackendUuid(api, "v7"));
            await writeUserState(api, userId, seeded);
            userStateCache.set(userId, seeded);
            api.sendToFrontend(
              {
                type: "spellbook:state",
                state: seeded,
                requestId: msg.requestId,
                sourceClientId: msg.clientId,
              } satisfies BackendToFrontendMessage,
              userId,
            );
            break;
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        api.log.error(`${EXTENSION_TAG} Message error (${msg.type}): ${message}`);
        reply(
          userId,
          { type: "spellbook:error", message, requestId: msg.requestId },
          frontendSessionId,
        );
      }
    },
  );

  const unsubLogout = api.on("USER_LOGGED_OUT", (payload) => {
    const uid = (payload as { userId?: string } | undefined)?.userId;
    if (uid) {
      userStateCache.delete(uid);
    }
  });

  api.log.info(`${EXTENSION_TAG} Backend initialized.`);

  return () => {
    unsubMessages();
    unsubLogout();
    userStateCache.clear();
  };
}

if (typeof spindle !== "undefined") {
  registerSpellBookBackend(spindle);
}
