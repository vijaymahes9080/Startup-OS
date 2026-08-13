import type { JsonLlmResult } from './llm.js';

export function pickJson<T>(result: JsonLlmResult<T>): { data: T } | { error: string } {
  if (!result.ok || result.data === undefined) {
    return { error: result.error ?? 'Unknown LLM error' };
  }
  return { data: result.data };
}

export function clampScore(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}
