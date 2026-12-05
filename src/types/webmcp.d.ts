export interface WebMCPJsonSchema {
  type?: 'object' | 'array' | 'string' | 'number' | 'integer' | 'boolean';
  description?: string;
  properties?: Record<string, WebMCPJsonSchema>;
  items?: WebMCPJsonSchema;
  required?: string[];
  enum?: Array<string | number | boolean>;
  minimum?: number;
  maximum?: number;
  additionalProperties?: boolean;
}

export interface WebMCPToolAnnotations {
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}

export interface WebMCPToolContent {
  type: 'text';
  text: string;
}

export interface WebMCPToolResult {
  content: WebMCPToolContent[];
  isError?: boolean;
}

export interface WebMCPToolClient {
  requestUserInteraction?: <T>(callback: () => Promise<T> | T) => Promise<T>;
}

export interface WebMCPToolDescriptor<
  TInput extends Record<string, unknown> = Record<string, unknown>,
> {
  name: string;
  title?: string;
  description: string;
  inputSchema?: WebMCPJsonSchema;
  annotations?: WebMCPToolAnnotations;
  execute: (
    input: TInput,
    client?: WebMCPToolClient,
  ) => Promise<WebMCPToolResult | unknown> | WebMCPToolResult | unknown;
}

export interface WebMCPRegisterOptions {
  signal?: AbortSignal;
}

export interface ModelContext {
  registerTool: <
    TInput extends Record<string, unknown> = Record<string, unknown>,
  >(
    tool: WebMCPToolDescriptor<TInput>,
    options?: WebMCPRegisterOptions,
  ) => void | Promise<void>;
  unregisterTool?: (name: string) => void | Promise<void>;
}

declare global {
  interface Document {
    readonly modelContext?: ModelContext;
  }

  interface Navigator {
    readonly modelContext?: ModelContext;
  }

  interface SubmitEvent {
    readonly agentInvoked?: boolean;
    respondWith?: (response: Promise<unknown> | unknown) => void;
  }
}

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | '';
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
