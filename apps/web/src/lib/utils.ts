import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export interface ApiOptions {
  method?: string;
  body?: unknown;
}

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const method = options.method ?? (options.body !== undefined ? 'POST' : 'GET');
  const token = localStorage.getItem('sos_token');
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) {
    let detail = '';
    try {
      const err = (await res.json()) as { message?: string | string[] };
      detail = Array.isArray(err.message) ? err.message.join(', ') : (err.message ?? '');
    } catch {
      /* non-JSON error body */
    }
    throw new Error(detail || `API ${path} failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}
