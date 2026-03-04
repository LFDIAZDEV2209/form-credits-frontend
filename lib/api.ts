import type { Credit, CreateCreditPayload, CreditsQuery } from './types';
import { getToken, clearToken } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

function buildQuery(params: CreditsQuery): string {
  const search = new URLSearchParams();
  if (params.filter?.trim()) search.set('filter', params.filter.trim());
  if (params.sortBy) search.set('sortBy', params.sortBy);
  if (params.order) search.set('order', params.order);
  const q = search.toString();
  return q ? `?${q}` : '';
}

function authHeaders(): HeadersInit {
  const token = getToken();
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

/** Si la respuesta es 401, limpia el token y lanza para que el UI muestre login */
function handleUnauthorized(res: Response): void {
  if (res.status === 401) {
    clearToken();
    throw new Error('UNAUTHORIZED');
  }
}

/** POST /api/auth/login - devuelve { access_token } */
export async function login(username: string, password: string): Promise<{ access_token: string }> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(parseApiError(res, text));
  }
  return res.json();
}

/** GET /api/credits con filtros y orden (requiere JWT) */
export async function getCredits(query: CreditsQuery = {}): Promise<Credit[]> {
  const res = await fetch(`${API_BASE}/credits${buildQuery(query)}`, {
    cache: 'no-store',
    headers: authHeaders(),
  });
  handleUnauthorized(res);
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

/** POST /api/credits - registrar nuevo crédito (requiere JWT) */
export async function createCredit(payload: CreateCreditPayload): Promise<Credit> {
  const res = await fetch(`${API_BASE}/credits`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  handleUnauthorized(res);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(parseApiError(res, text));
  }
  return res.json();
}
