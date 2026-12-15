import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createTextToolResult,
  getModelContext,
  isWebMCPSupported,
  registerWebMCPTool,
} from '~~/src/lib/webmcp';
import type { ModelContext } from '~~/src/types/webmcp';

describe('webmcp helpers', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns null and false when neither document nor navigator exposes modelContext', () => {
    vi.stubGlobal('document', {});
    vi.stubGlobal('navigator', {});

    expect(getModelContext()).toBeNull();
    expect(isWebMCPSupported()).toBe(false);
  });

  it('prefers document.modelContext over navigator.modelContext', () => {
    const docContext: ModelContext = { registerTool: vi.fn() };
    const navContext: ModelContext = { registerTool: vi.fn() };

    vi.stubGlobal('document', { modelContext: docContext });
    vi.stubGlobal('navigator', { modelContext: navContext });

    expect(getModelContext()).toBe(docContext);
    expect(isWebMCPSupported()).toBe(true);
  });

  it('falls back to navigator.modelContext when document.modelContext is absent', () => {
    const navContext: ModelContext = { registerTool: vi.fn() };

    vi.stubGlobal('document', {});
    vi.stubGlobal('navigator', { modelContext: navContext });

    expect(getModelContext()).toBe(navContext);
    expect(isWebMCPSupported()).toBe(true);
  });

  it('registers with AbortSignal, aborts on cleanup, and calls legacy unregisterTool once', () => {
    let capturedSignal: AbortSignal | undefined;
    const registerTool = vi.fn((_descriptor, options) => {
      capturedSignal = options?.signal;
    });
    const unregisterTool = vi.fn();

    vi.stubGlobal('document', {
      modelContext: { registerTool, unregisterTool } satisfies ModelContext,
    });
    vi.stubGlobal('navigator', {});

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
