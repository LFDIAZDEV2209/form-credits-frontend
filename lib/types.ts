/** Límites alineados con backend (entidad Credit y CreateCreditDto) */
export const CREDIT_LIMITS = {
  customerNameMax: 150,
  customerIdMax: 50,
  creditValueMax: 99_999_999.99,
  interestRateMax: 100,
  termMonthsMax: 600,
  comercialAgentMax: 100,
} as const;

/** DTO para crear un crédito (alineado con backend CreateCreditDto) */
export interface CreateCreditPayload {
  customerName: string;
  customerId: string;
  creditValue: number;
  interestRate: number;
  termMonths: number;
  comercialAgent: string;
}

/** Crédito devuelto por el API (entity Credit) */
export interface Credit {
  id: string;
  customerName: string;
  customerId: string;
  creditValue: number;
  interestRate: number;
  termMonths: number;
  comercialAgent: string;
  createdAt: string;
}

/** Parámetros de consulta para GET /credits */
export interface CreditsQuery {
  filter?: string;
  sortBy?: 'createdAt' | 'creditValue';
  order?: 'ASC' | 'DESC';
}
