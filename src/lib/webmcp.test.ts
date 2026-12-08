import { describe, it, expect, afterEach, vi } from 'vitest';
import {
  createTextToolResult,
  getModelContext,
  isWebMCPSupported,
  registerWebMCPTool,
} from '@/lib/webmcp';
import type { ModelContext } from '@/types/webmcp';

const clearModelContexts = () => {
  Object.defineProperty(document, 'modelContext', {
    value: undefined,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(navigator, 'modelContext', {
    value: undefined,
    configurable: true,
    writable: true,
  });
};

describe('webmcp helpers', () => {
  afterEach(() => {
    clearModelContexts();
    vi.restoreAllMocks();
  });

  it('returns null and false when neither document nor navigator exposes modelContext', () => {
    clearModelContexts();

    expect(getModelContext()).toBeNull();
    expect(isWebMCPSupported()).toBe(false);
  });

  it('prefers document.modelContext over navigator.modelContext', () => {
    const docContext: ModelContext = { registerTool: vi.fn() };
    const navContext: ModelContext = { registerTool: vi.fn() };

    Object.defineProperty(document, 'modelContext', {
      value: docContext,
      configurable: true,
    });
    Object.defineProperty(navigator, 'modelContext', {
      value: navContext,
      configurable: true,
    });

    expect(getModelContext()).toBe(docContext);
    expect(isWebMCPSupported()).toBe(true);
  });

  it('falls back to navigator.modelContext when document.modelContext is absent', () => {
    const navContext: ModelContext = { registerTool: vi.fn() };

    Object.defineProperty(navigator, 'modelContext', {
      value: navContext,
      configurable: true,
    });

    expect(getModelContext()).toBe(navContext);
    expect(isWebMCPSupported()).toBe(true);
  });

  it('registers with AbortSignal, aborts on cleanup, and calls legacy unregisterTool once', () => {
    let capturedSignal: AbortSignal | undefined;
    const registerTool = vi.fn((_descriptor, options) => {
      capturedSignal = options?.signal;
    });
    const unregisterTool = vi.fn();

    Object.defineProperty(document, 'modelContext', {
      value: { registerTool, unregisterTool } satisfies ModelContext,
      configurable: true,
    });

    const cleanup = registerWebMCPTool({
      name: 'demo_tool',
      description: 'Demo tool',
      execute: () => createTextToolResult({ ok: true }),
    });

    expect(registerTool).toHaveBeenCalledTimes(1);
    expect(capturedSignal).toBeInstanceOf(AbortSignal);
    expect(capturedSignal?.aborted).toBe(false);

    cleanup();
    cleanup(); // idempotent

    expect(capturedSignal?.aborted).toBe(true);
    expect(unregisterTool).toHaveBeenCalledTimes(1);
    expect(unregisterTool).toHaveBeenCalledWith('demo_tool');
  });

  it('formats string and JSON payloads in createTextToolResult', () => {
    expect(createTextToolResult('hello')).toEqual({
      content: [{ type: 'text', text: 'hello' }],
    });

    expect(createTextToolResult({ error: 'bad input' }, true)).toEqual({
      content: [
        { type: 'text', text: JSON.stringify({ error: 'bad input' }, null, 2) },
      ],
      isError: true,
    });
  });
});
