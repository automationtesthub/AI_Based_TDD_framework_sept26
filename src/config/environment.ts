import dotenv from 'dotenv';

dotenv.config();

export interface EnvironmentConfig {
  baseUrl: string;
  headless: boolean;
  workers: number | '50%';
  retries: number;
  globalTimeoutMs: number;
  actionTimeoutMs: number;
  assertionTimeoutMs: number;
}

function booleanFromEnvironment(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.toLowerCase() !== 'false';
}

function integerFromEnvironment(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new Error(`Invalid numeric environment value: ${value}`);
  }
  return parsed;
}

export function workersFromEnvironment(value: string | undefined): number | '50%' {
  if (!value) return '50%';
  if (value.endsWith('%')) return value as '50%';
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    throw new Error(`Invalid workers value: ${value}`);
  }
  return parsed;
}

export const environment: EnvironmentConfig = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  headless: booleanFromEnvironment(process.env.HEADLESS, true),
  workers: workersFromEnvironment(process.env.WORKERS),
  retries: integerFromEnvironment(process.env.RETRIES, 0),
  globalTimeoutMs: integerFromEnvironment(process.env.GLOBAL_TIMEOUT_MS, 300000),
  actionTimeoutMs: integerFromEnvironment(process.env.ACTION_TIMEOUT_MS, 15000),
  assertionTimeoutMs: integerFromEnvironment(process.env.ASSERT_TIMEOUT_MS, 10000),
};
