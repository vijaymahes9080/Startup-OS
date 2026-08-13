export interface LlmConfig {
  provider: 'openai' | 'local';
  apiKey?: string;
  baseUrl: string;
  model: string;
  timeoutMs?: number;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface JsonLlmResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export class LlmClient {
  constructor(private readonly config: LlmConfig) {}

  get enabled(): boolean {
    return this.config.provider === 'local' || Boolean(this.config.apiKey);
  }

  async chat(messages: ChatMessage[], temperature = 0.4): Promise<string> {
    if (!this.enabled) {
      throw new Error(
        'LLM not configured. Set LLM_PROVIDER/LLM_API_KEY or provide a mock fallback.',
      );
    }
    const base = this.config.baseUrl.replace(/\/+$/, '');
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(this.config.apiKey
          ? { Authorization: `Bearer ${this.config.apiKey}` }
          : {}),
      },
      body: JSON.stringify({
        model: this.config.model,
        messages,
        temperature,
      }),
      signal: AbortSignal.timeout(this.config.timeoutMs ?? 60_000),
    });

    if (!res.ok) {
      throw new Error(`LLM request failed: ${res.status} ${await res.text()}`);
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    return data.choices?.[0]?.message?.content ?? '';
  }

  /** Ask the model for strict JSON and parse it, returning a discriminated result. */
  async json<T>(system: string, user: string, temperature = 0.2): Promise<JsonLlmResult<T>> {
    try {
      const raw = await this.chat(
        [
          {
            role: 'system',
            content: `${system}\nReply with a single valid JSON object and nothing else.`,
          },
          { role: 'user', content: user },
        ],
        temperature,
      );
      const start = raw.indexOf('{');
      const end = raw.lastIndexOf('}');
      if (start === -1 || end === -1) {
        return { ok: false, error: `Model returned non-JSON: ${raw.slice(0, 200)}` };
      }
      return { ok: true, data: JSON.parse(raw.slice(start, end + 1)) as T };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  }
}
