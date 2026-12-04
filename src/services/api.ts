
import type {
  CurrencyCode,
  CurrencyRateItem,
  ExchangeRatesResponse,
} from '../types';

/**
 * Frankfurter API v2 yapılandırması.
 * API anahtarı gerektirmez.
 */
export const API_CONFIG = {
  baseUrl: 'https://api.frankfurter.dev/v2/rates',
} as const;

/**
 * Para birimlerinin Türkçe karşılıkları.
 */
export const CURRENCY_NAMES: Record<string, string> = {
  USD: 'ABD Doları',
  EUR: 'Euro',
  GBP: 'İngiliz Sterlini',
  CHF: 'İsviçre Frangı',
  JPY: 'Japon Yeni',
  CAD: 'Kanada Doları',
  AUD: 'Avustralya Doları',
  SAR: 'Suudi Arabistan Riyali',
  TRY: 'Türk Lirası',
};

/**
 * Frankfurter API v2 yanıtındaki tek bir kur satırı.
 */
interface FrankfurterRate {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

/**
 * İstek adresini oluşturur.
 */
function buildRatesUrl(base: CurrencyCode): string {
  const normalizedBase = base.trim().toUpperCase();

  return `${API_CONFIG.baseUrl}?base=${encodeURIComponent(normalizedBase)}`;
}

/**
 * Frankfurter API'den döviz kurlarını asenkron olarak çeker.
 */
export async function fetchLatestRates(
  base: CurrencyCode = 'TRY',
): Promise<ExchangeRatesResponse> {
  const normalizedBase = base.trim().toUpperCase();

  if (!normalizedBase) {
    throw new Error('Baz para birimi belirtilmelidir.');
  }

  const endpoint = buildRatesUrl(normalizedBase);

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(
      `Döviz kurları alınamadı (HTTP ${response.status}).`,
    );
  }

  const rawData: unknown = await response.json();

  if (!Array.isArray(rawData) || rawData.length === 0) {
    throw new Error(
      'Döviz servisinden geçerli kur verisi alınamadı.',
    );
  }

  const rows = rawData as FrankfurterRate[];
  const firstRow = rows[0];

  if (
    typeof firstRow.base !== 'string' ||
    typeof firstRow.date !== 'string'
  ) {
    throw new Error(
      'Döviz servisinden geçersiz veri formatı döndü.',
    );
  }

  const rates: Record<string, number> = {};

  for (const row of rows) {
    if (
      typeof row.quote === 'string' &&
      typeof row.rate === 'number' &&
      Number.isFinite(row.rate) &&
      row.rate > 0
    ) {
      rates[row.quote.toUpperCase()] = row.rate;
    }
  }

  return {
    base: firstRow.base.toUpperCase(),
    date: firstRow.date,
    rates,
  };
}

/**
 * Ham kur verisini uygulama içindeki para birimi listesine dönüştürür.
 */
export function mapRatesToCurrencyItems(
  response: ExchangeRatesResponse,
): CurrencyRateItem[] {
  const tryRateInBase =
    response.base === 'TRY' ? 1 : response.rates.TRY;

  return Object.entries(response.rates)
    .filter(
      ([code, rate]) =>
        code !== response.base &&
        typeof rate === 'number' &&
        Number.isFinite(rate) &&
        rate > 0,
    )
    .map(([code, baseRate]) => {
      let rateToTry = 0;

      if (response.base === 'TRY') {
        // 1 birim yabancı para = kaç TRY?
        rateToTry = 1 / baseRate;
      } else if (
        typeof tryRateInBase === 'number' &&
        tryRateInBase > 0
      ) {
        // Çapraz kur hesaplaması.
        rateToTry = tryRateInBase / baseRate;
      }

      return {
        code,
        name: CURRENCY_NAMES[code] ?? code,
        rateToTry,
        baseRate,
      };
    })
    .sort((a, b) => a.code.localeCompare(b.code));
}
