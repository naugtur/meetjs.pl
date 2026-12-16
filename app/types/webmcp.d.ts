import type { ModelContext } from '~~/src/types/webmcp';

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

export {};
