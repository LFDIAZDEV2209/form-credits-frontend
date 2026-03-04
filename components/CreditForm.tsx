'use client';

import { useState } from 'react';
import { createCredit } from '@/lib/api';
import type { CreateCreditPayload } from '@/lib/types';
import { CREDIT_LIMITS } from '@/lib/types';

interface CreditFormProps {
  onSuccess?: () => void;
  onUnauthorized?: () => void;
}

const initial: CreateCreditPayload = {
  customerName: '',
  customerId: '',
  creditValue: 0,
  interestRate: 0,
  termMonths: 0,
  comercialAgent: '',
};

export function CreditForm({ onSuccess, onUnauthorized }: CreditFormProps) {
  const [form, setForm] = useState<CreateCreditPayload>(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setError(null);
    if (name === 'creditValue' || name === 'interestRate' || name === 'termMonths') {
      setForm((prev) => ({ ...prev, [name]: value === '' ? 0 : Number(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validate = (): string | null => {
    if (!form.customerName.trim()) return 'El nombre del cliente es requerido.';
    if (form.customerName.length > CREDIT_LIMITS.customerNameMax) {
      return `El nombre del cliente no puede superar ${CREDIT_LIMITS.customerNameMax} caracteres.`;
    }
    if (!form.customerId.trim()) return 'La cédula o ID es requerido.';
    if (form.customerId.length > CREDIT_LIMITS.customerIdMax) {
      return `La cédula o ID no puede superar ${CREDIT_LIMITS.customerIdMax} caracteres.`;
    }
    if (!form.creditValue || form.creditValue < 1) return 'El valor del crédito debe ser mayor a 0.';
    if (form.creditValue > CREDIT_LIMITS.creditValueMax) {
      return `El valor del crédito no puede superar ${CREDIT_LIMITS.creditValueMax.toLocaleString('es-CO')} (máximo 8 dígitos enteros y 2 decimales).`;
    }
    if (form.interestRate < 0) return 'La tasa de interés no puede ser negativa.';
    if (form.interestRate > CREDIT_LIMITS.interestRateMax) {
      return `La tasa de interés no puede superar ${CREDIT_LIMITS.interestRateMax}%.`;
    }
    if (!form.termMonths || form.termMonths < 1) return 'El plazo en meses debe ser al menos 1.';
    if (form.termMonths > CREDIT_LIMITS.termMonthsMax) {
      return `El plazo no puede superar ${CREDIT_LIMITS.termMonthsMax} meses (50 años).`;
    }
    if (!form.comercialAgent.trim()) return 'El nombre del comercial es requerido.';
    if (form.comercialAgent.length > CREDIT_LIMITS.comercialAgentMax) {
      return `El nombre del comercial no puede superar ${CREDIT_LIMITS.comercialAgentMax} caracteres.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await createCredit(form);
      setForm(initial);
      setSuccess(true);
      onSuccess?.();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Error al registrar el crédito.';
      if (msg === 'UNAUTHORIZED') onUnauthorized?.();
      else setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-100">
        Registro de créditos
      </h2>
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Nombre del cliente
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            maxLength={CREDIT_LIMITS.customerNameMax}
            value={form.customerName}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Ej. Juan Pérez"
          />
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {form.customerName.length}/{CREDIT_LIMITS.customerNameMax}
          </p>
        </div>
        <div>
          <label htmlFor="customerId" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Cédula o ID
          </label>
          <input
            id="customerId"
            name="customerId"
            type="text"
            maxLength={CREDIT_LIMITS.customerIdMax}
            value={form.customerId}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Ej. 123456789"
          />
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {form.customerId.length}/{CREDIT_LIMITS.customerIdMax}
          </p>
        </div>
        <div>
          <label htmlFor="creditValue" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Valor del crédito
          </label>
          <input
            id="creditValue"
            name="creditValue"
            type="number"
            min={1}
            max={CREDIT_LIMITS.creditValueMax}
            step={0.01}
            value={form.creditValue || ''}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Máx. 99.999.999,99"
          />
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Máximo 8 dígitos enteros y 2 decimales
          </p>
        </div>
        <div>
          <label htmlFor="interestRate" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Tasa de interés (%)
          </label>
          <input
            id="interestRate"
            name="interestRate"
            type="number"
            min={0}
            max={CREDIT_LIMITS.interestRateMax}
            step={0.01}
            value={form.interestRate || ''}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Ej. 2 (máx. 100%)"
          />
        </div>
        <div>
          <label htmlFor="termMonths" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Plazo (meses)
          </label>
          <input
            id="termMonths"
            name="termMonths"
            type="number"
            min={1}
            max={CREDIT_LIMITS.termMonthsMax}
            value={form.termMonths || ''}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Ej. 12 (máx. 600)"
          />
        </div>
        <div>
          <label htmlFor="comercialAgent" className="mb-1 block text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Comercial que registra
          </label>
          <input
            id="comercialAgent"
            name="comercialAgent"
            type="text"
            maxLength={CREDIT_LIMITS.comercialAgentMax}
            value={form.comercialAgent}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
            placeholder="Ej. Ana García"
          />
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {form.comercialAgent.length}/{CREDIT_LIMITS.comercialAgentMax}
          </p>
        </div>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Registrando…' : 'Registrar'}
          </button>
          {error && (
            <p className="text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          )}
          {success && (
            <p className="text-sm text-green-600 dark:text-green-400">
              Crédito registrado correctamente. Se enviará un correo a fyasocialcapital@gmail.com
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
