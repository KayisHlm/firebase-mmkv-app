import Constants from 'expo-constants';
import { Platform } from 'react-native';

const useFallback = Platform.OS === 'web' || Constants.appOwnership === 'expo';

const createFallback = () => {
  const m = new Map<string, string>();
  return {
    getString: (key: string) => m.get(key),
    set: (key: string, value: string | number | boolean) => m.set(key, String(value)),
    delete: (key: string) => m.delete(key),
    getBoolean: (key: string) => {
      const v = m.get(key);
      if (v === undefined) return undefined as any;
      if (v === 'true') return true as any;
      if (v === 'false') return false as any;
      return undefined as any;
    },
    getNumber: (key: string) => {
      const v = m.get(key);
      return v === undefined ? undefined as any : Number(v);
    },
  } as any;
};

export const storage: any = useFallback
  ? createFallback()
  : new (require('react-native-mmkv').MMKV)({ id: 'app-storage' });

export const getString = (key: string) => storage.getString(key) ?? null;
export const setString = (key: string, value: string) => storage.set(key, value);
export const deleteKey = (key: string) => storage.delete(key);

export const getBoolean = (key: string) => storage.getBoolean(key) ?? null;
export const setBoolean = (key: string, value: boolean) => storage.set(key, value);
export const getNumber = (key: string) => storage.getNumber(key) ?? null;
export const setNumber = (key: string, value: number) => storage.set(key, value);
export const getObject = <T>(key: string): T | null => {
  const raw = storage.getString(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
};
export const setObject = (key: string, value: unknown) => storage.set(key, JSON.stringify(value));

export const Keys = {
  authUser: 'auth:user',
};