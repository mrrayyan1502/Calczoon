/**
 * CalcZoon Currency Fallback & Cross-Rate Engine
 * Provides reliable historical central bank reference rates when live ECB API is unreachable.
 * Guaranteed safety: Returns null for unsupported pairs; NEVER silently defaults to 1.0.
 */

export const FALLBACK_RATES_DATE = '2024 (static historical estimate)';

export const FALLBACK_BASE_RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 152.4,
  AUD: 1.53,
  CAD: 1.36,
  CHF: 0.88,
  CNY: 7.24,
  HKD: 7.78,
  NZD: 1.66,
  INR: 83.5,
  SGD: 1.32,
  ZAR: 18.2,
  AED: 3.67,
  SAR: 3.75,
};

export function resolveFallbackExchangeRate(from, to) {
  if (!from || !to) return null;
  if (from === to) return 1.0;

  const fromBase = FALLBACK_BASE_RATES[from];
  const toBase = FALLBACK_BASE_RATES[to];

  if (fromBase && toBase) {
    return toBase / fromBase;
  }
  return null;
}
