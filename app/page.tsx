'use client';

import { useState, useEffect } from 'react';
import { CreditForm } from '@/components/CreditForm';
import { CreditTable } from '@/components/CreditTable';
import { LoginForm } from '@/components/LoginForm';
import { getToken, clearToken } from '@/lib/auth';

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    setToken(getToken());
    setMounted(true);
  }, []);

  const handleLoginSuccess = () => setToken(getToken());
  const handleLogout = () => {
    clearToken();
    setToken(null);
  };
  const handleUnauthorized = () => setToken(null);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <p className="text-zinc-500 dark:text-zinc-400">Cargando…</p>
      </div>
    );
  }

  if (token === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <LoginForm onSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
              Gestión de Créditos
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Registro y consulta de créditos — FYA Social Capital
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col gap-8">
          <CreditForm
            onSuccess={() => setRefreshTrigger((t) => t + 1)}
            onUnauthorized={handleUnauthorized}
          />
          <CreditTable refreshTrigger={refreshTrigger} onUnauthorized={handleUnauthorized} />
        </div>
      </main>
    </div>
  );
}
