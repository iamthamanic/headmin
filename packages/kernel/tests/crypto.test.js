"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const crypto_1 = require("../src/crypto");
(0, vitest_1.describe)('crypto', () => {
    (0, vitest_1.it)('round trips secrets', () => {
        const masterKey = 'test-master-key-32-bytes-minimum-0001';
        const payload = 'super-secret';
        const encrypted = (0, crypto_1.encryptSecret)(payload, masterKey);
        const decrypted = (0, crypto_1.decryptSecret)(encrypted, masterKey);
        (0, vitest_1.expect)(decrypted).toBe(payload);
    });
});
