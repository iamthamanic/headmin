import { describe, it, expect } from 'vitest';
import { encryptSecret, decryptSecret } from '../src/crypto';

describe('crypto', () => {
  it('round trips secrets', () => {
    const masterKey = 'test-master-key-32-bytes-minimum-0001';
    const payload = 'super-secret';
    const encrypted = encryptSecret(payload, masterKey);
    const decrypted = decryptSecret(encrypted, masterKey);
    expect(decrypted).toBe(payload);
  });
});
