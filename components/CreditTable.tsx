'use client';

import { useState, useEffect, useCallback } from 'react';
import { getCredits } from '@/lib/api';
import type { Credit, CreditsQuery } from '@/lib/types';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('es-CO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

function formatMoney(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value));
}

interface CreditTableProps {
  /** Cambiar este valor (ej. tras registrar un crédito) para recargar la tabla */
  refreshTrigger?: number;
  /** Llamado cuando el API devuelve 401 (sesión expirada o inválida) */
  onUnauthorized?: () => void;
}

export function CreditTable({ refreshTrigger = 0, onUnauthorized }: CreditTableProps) {
  const [credits, setCredits] = useState<Credit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState<CreditsQuery['sortBy']>('createdAt');
  const [order, setOrder] = useState<CreditsQuery['order']>('DESC');

  const fetchCredits = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCredits({ filter: filter || undefined, sortBy, order });
      setCredits(data);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Error al cargar créditos.';
      if (msg === 'UNAUTHORIZED') onUnauthorized?.();
      else setError(msg);
    } finally {
      setLoading(false);
    }
  }, [filter, sortBy, order]);

  useEffect(() => {
    const t = setTimeout(() => fetchCredits(), 300);
    return () => clearTimeout(t);
  }, [fetchCredits, refreshTrigger]);

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100">
        Consulta de créditos
      </h2>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Filtrar por nombre, ID o comercial"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="min-w-[200px] flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        />
        <div className="flex items-center gap-2">
          <label htmlFor="sortBy" className="text-sm text-zinc-600 dark:text-zinc-400">
            Ordenar por
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as CreditsQuery['sortBy'])}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <option value="createdAt">Fecha</option>
            <option value="creditValue">Valor del crédito</option>
          </select>
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value as CreditsQuery['order'])}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <option value="DESC">Mayor a menor</option>
            <option value="ASC">Menor a mayor</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">Cargando…</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-600 dark:border-zinc-600 dark:text-zinc-400">
                <th className="pb-2 pr-4 font-medium">Cliente</th>
                <th className="pb-2 pr-4 font-medium">Cédula / ID</th>
                <th className="pb-2 pr-4 font-medium">Valor</th>
                <th className="pb-2 pr-4 font-medium">Tasa %</th>
                <th className="pb-2 pr-4 font-medium">Plazo (meses)</th>
                <th className="pb-2 pr-4 font-medium">Comercial</th>
                <th className="pb-2 font-medium">Fecha registro</th>
              </tr>
            </thead>
            <tbody>
              {credits.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-zinc-500 dark:text-zinc-400">
                    No hay créditos registrados.
                  </td>
                </tr>
              ) : (
                credits.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-zinc-100 text-zinc-800 dark:border-zinc-700 dark:text-zinc-200"
                  >
                    <td className="py-3 pr-4">{c.customerName}</td>
                    <td className="py-3 pr-4">{c.customerId}</td>
                    <td className="py-3 pr-4">{formatMoney(c.creditValue)}</td>
                    <td className="py-3 pr-4">{c.interestRate}</td>
                    <td className="py-3 pr-4">{c.termMonths}</td>
                    <td className="py-3 pr-4">{c.comercialAgent}</td>
                    <td className="py-3">{formatDate(c.createdAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
