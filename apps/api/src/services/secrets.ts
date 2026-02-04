import { decryptSecret, encryptSecret, type EncryptedSecret } from '@headmin/kernel';
import { config } from '../config';

export function encryptObject(payload: Record<string, any>): EncryptedSecret {
  return encryptSecret(JSON.stringify(payload), config.MASTER_KEY);
}

export function decryptObject(payload: EncryptedSecret): Record<string, any> {
  return JSON.parse(decryptSecret(payload, config.MASTER_KEY));
}
