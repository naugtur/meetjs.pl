import type {
  ModelContext,
  WebMCPToolDescriptor,
  WebMCPToolResult,
} from '../types/webmcp';

/**
 * Returns the browser's WebMCP ModelContext surface if available.
 * Prefers `document.modelContext` (current spec) and falls back to
 * `navigator.modelContext` (early preview builds).
 */
export const getModelContext = (): ModelContext | null => {
  if (
    typeof document !== 'undefined' &&
    document.modelContext &&
    typeof document.modelContext.registerTool === 'function'
  ) {
    return document.modelContext;
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.modelContext &&
    typeof navigator.modelContext.registerTool === 'function'
  ) {
    return navigator.modelContext;
  }

  return null;
};

export const isWebMCPSupported = (): boolean => getModelContext() !== null;

export const createTextToolResult = (
  payload: unknown,
  isError = false,
): WebMCPToolResult => ({
  content: [
    {
      type: 'text',
      text:
        typeof payload === 'string'
          ? payload
          : JSON.stringify(payload, null, 2),
    },
  ],
  ...(isError ? { isError: true } : {}),
});

/**
 * Imperatively registers a single WebMCP tool and returns an idempotent
 * cleanup function that unregisters it via AbortSignal (and legacy
 * `unregisterTool` when present).
 */
export const registerWebMCPTool = <
  TInput extends Record<string, unknown> = Record<string, unknown>,
>(
  descriptor: WebMCPToolDescriptor<TInput>,
): (() => void) => {
  const modelContext = getModelContext();
  if (!modelContext) {
    return () => {};
  }

  const controller = new AbortController();
  let unregistered = false;

  try {
    const registration = modelContext.registerTool(descriptor, {
      signal: controller.signal,
    });
    if (registration && typeof registration.catch === 'function') {
      registration.catch(() => {
        // Ignore registration rejections (e.g., aborted during unmount or unsupported flags)
      });
    }
  } catch {
    return () => {};
  }

  return () => {
    if (unregistered) return;
    unregistered = true;

    controller.abort();

    if (typeof modelContext.unregisterTool === 'function') {
      try {
        const result = modelContext.unregisterTool(descriptor.name);
        if (result && typeof result.catch === 'function') {
          result.catch(() => {
            // Tool may already be unregistered by AbortSignal
          });
        }
      } catch {
        // Ignore cleanup errors
      }
    }
  };
};
