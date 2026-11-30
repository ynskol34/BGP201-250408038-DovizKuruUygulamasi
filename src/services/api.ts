import Config from 'react-native-config';

export const API_CONFIG = {
  baseUrl: Config.EXCHANGE_RATE_API_URL ?? '',
  apiKey: Config.EXCHANGE_RATE_API_KEY ?? '',
} as const;