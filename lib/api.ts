import type { Credit, CreateCreditPayload, CreditsQuery } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

function buildQuery(params: CreditsQuery): string {
  const search = new URLSearchParams();
  if (params.filter?.trim()) search.set('filter', params.filter.trim());
  if (params.sortBy) search.set('sortBy', params.sortBy);
  if (params.order) search.set('order', params.order);
  const q = search.toString();
  return q ? `?${q}` : '';
}

/** GET /api/credits con filtros y orden */
export async function getCredits(query: CreditsQuery = {}): Promise<Credit[]> {
  const res = await fetch(`${API_BASE}/credits${buildQuery(query)}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Error ${res.status}`);
  }
  return res.json();
}

/** Parsea el cuerpo de error del backend (NestJS ValidationPipe devuelve message: string | string[]) */
function parseApiError(res: Response, text: string): string {
  try {
    const body = JSON.parse(text) as { message?: string | string[] };
    const msg = body?.message;
    if (Array.isArray(msg)) return msg.join('. ');
    if (typeof msg === 'string') return msg;
  } catch {
    /* ignorar si no es JSON */
  }
  return text || `Error ${res.status}`;
}

/** POST /api/credits - registrar nuevo crédito */
export async function createCredit(payload: CreateCreditPayload): Promise<Credit> {
  const res = await fetch(`${API_BASE}/credits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(parseApiError(res, text));
  }
  return res.json();
}
