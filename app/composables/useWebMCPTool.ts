import type { MaybeRefOrGetter } from 'vue';
import { registerWebMCPTool } from '~~/src/lib/webmcp';
import type {
  WebMCPJsonSchema,
  WebMCPToolAnnotations,
  WebMCPToolClient,
  WebMCPToolDescriptor,
} from '~~/src/types/webmcp';

export interface UseWebMCPToolOptions<
  TInput extends Record<string, unknown> = Record<string, unknown>,
> extends Omit<WebMCPToolDescriptor<TInput>, 'inputSchema' | 'annotations'> {
  inputSchema?: MaybeRefOrGetter<WebMCPJsonSchema | undefined>;
  annotations?: MaybeRefOrGetter<WebMCPToolAnnotations | undefined>;
  enabled?: MaybeRefOrGetter<boolean>;
}

/**
 * Registers a WebMCP tool for the lifetime of the mounting component.
 * Keeps `execute` outside the registration key so handlers read fresh Vue
 * state without re-registering the tool on reactive updates.
 */
export const useWebMCPTool = <
  TInput extends Record<string, unknown> = Record<string, unknown>,
>(
  options: UseWebMCPToolOptions<TInput>,
) => {
  const isMounted = ref(false);

  onMounted(() => {
    isMounted.value = true;
  });

  const registrationKey = computed(() => {
    if (!isMounted.value) return null;
    if (options.enabled !== undefined && !toValue(options.enabled)) {
      return null;
    }

    return JSON.stringify({
      name: options.name,
      title: options.title,
      description: options.description,
      inputSchema: toValue(options.inputSchema),
      annotations: toValue(options.annotations),
    });
  });

  watch(
    registrationKey,
    (key, _previous, onCleanup) => {
      if (!key) return;

      const parsed = JSON.parse(key) as {
        name: string;
        title?: string;
        description: string;
        inputSchema?: WebMCPJsonSchema;
        annotations?: WebMCPToolAnnotations;
      };

      const unregister = registerWebMCPTool<TInput>({
        name: parsed.name,
        ...(parsed.title ? { title: parsed.title } : {}),
        description: parsed.description,
        ...(parsed.inputSchema ? { inputSchema: parsed.inputSchema } : {}),
        ...(parsed.annotations ? { annotations: parsed.annotations } : {}),
        execute: (input: TInput, client?: WebMCPToolClient) =>
          options.execute(input, client),
      });

      onCleanup(unregister);
    },
    { immediate: true, flush: 'sync' },
  );
};
