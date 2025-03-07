import { EConfigKeys } from './config-keys';

export function getConfigKey<T>(key: EConfigKeys, field: keyof T) {
  return `${key}.${field as string}`;
}
