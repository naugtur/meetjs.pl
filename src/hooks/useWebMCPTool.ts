'use client';

import { useEffect, useRef } from 'react';
import { registerWebMCPTool } from '@/lib/webmcp';
import type {
  WebMCPJsonSchema,
  WebMCPToolAnnotations,
  WebMCPToolClient,
  WebMCPToolDescriptor,
} from '@/types/webmcp';

interface UseWebMCPToolOptions<
  TInput extends Record<string, unknown> = Record<string, unknown>,
> extends WebMCPToolDescriptor<TInput> {
  enabled?: boolean;
}

/**
 * Registers a WebMCP tool for the lifetime of the mounting component.
 * Uses a ref for `execute` so tool handlers always read fresh React state
 * without re-registering the tool on every render.
 */
export const useWebMCPTool = <
  TInput extends Record<string, unknown> = Record<string, unknown>,
>({
  name,
  title,
  description,
  inputSchema,
  annotations,
  execute,
  enabled = true,
}: UseWebMCPToolOptions<TInput>) => {
  const executeRef = useRef(execute);

  useEffect(() => {
    executeRef.current = execute;
  }, [execute]);

  const inputSchemaKey = inputSchema ? JSON.stringify(inputSchema) : '';
  const annotationsKey = annotations ? JSON.stringify(annotations) : '';

  useEffect(() => {
    if (!enabled) return;

    const parsedSchema = inputSchemaKey
      ? (JSON.parse(inputSchemaKey) as WebMCPJsonSchema)
      : undefined;
    const parsedAnnotations = annotationsKey
      ? (JSON.parse(annotationsKey) as WebMCPToolAnnotations)
      : undefined;

    return registerWebMCPTool<TInput>({
      name,
      ...(title ? { title } : {}),
      description,
      ...(parsedSchema ? { inputSchema: parsedSchema } : {}),
      ...(parsedAnnotations ? { annotations: parsedAnnotations } : {}),
      execute: (input: TInput, client?: WebMCPToolClient) =>
        executeRef.current(input, client),
    });
  }, [enabled, name, title, description, inputSchemaKey, annotationsKey]);
};
