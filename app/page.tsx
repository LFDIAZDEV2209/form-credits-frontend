'use client';

import { useState } from 'react';
import { CreditForm } from '@/components/CreditForm';
import { CreditTable } from '@/components/CreditTable';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
            Gestión de Créditos
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Registro y consulta de créditos — FYA Social Capital
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col gap-8">
          <CreditForm onSuccess={() => setRefreshTrigger((t) => t + 1)} />
          <CreditTable refreshTrigger={refreshTrigger} />
        </div>
      </main>
    </div>
  );
}
