import crypto from 'crypto';

export type EncryptedSecret = {
  cipherText: string;
  iv: string;
  tag: string;
  wrappedKey: string;
  wrappedKeyIv: string;
  wrappedKeyTag: string;
};

function deriveKey(masterKey: string): Buffer {
  return crypto.createHash('sha256').update(masterKey).digest();
}

function encryptWithKey(plaintext: Buffer, key: Buffer) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const cipherText = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { cipherText, iv, tag };
}

function decryptWithKey(cipherText: Buffer, iv: Buffer, tag: Buffer, key: Buffer) {
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const plain = Buffer.concat([decipher.update(cipherText), decipher.final()]);
  return plain;
}

export function encryptSecret(plaintext: string, masterKey: string): EncryptedSecret {
  const masterKeyBytes = deriveKey(masterKey);
  const dataKey = crypto.randomBytes(32);

  const encryptedData = encryptWithKey(Buffer.from(plaintext, 'utf8'), dataKey);
  const wrappedKey = encryptWithKey(dataKey, masterKeyBytes);

  return {
    cipherText: encryptedData.cipherText.toString('base64'),
    iv: encryptedData.iv.toString('base64'),
    tag: encryptedData.tag.toString('base64'),
    wrappedKey: wrappedKey.cipherText.toString('base64'),
    wrappedKeyIv: wrappedKey.iv.toString('base64'),
    wrappedKeyTag: wrappedKey.tag.toString('base64')
  };
}

export function decryptSecret(payload: EncryptedSecret, masterKey: string): string {
  const masterKeyBytes = deriveKey(masterKey);
  const dataKey = decryptWithKey(
    Buffer.from(payload.wrappedKey, 'base64'),
    Buffer.from(payload.wrappedKeyIv, 'base64'),
    Buffer.from(payload.wrappedKeyTag, 'base64'),
    masterKeyBytes
  );

  const plaintext = decryptWithKey(
    Buffer.from(payload.cipherText, 'base64'),
    Buffer.from(payload.iv, 'base64'),
    Buffer.from(payload.tag, 'base64'),
    dataKey
  );

  return plaintext.toString('utf8');
}
