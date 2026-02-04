# Security

## Secrets
Secrets are stored encrypted at rest using AES-256-GCM with envelope-style wrapping:
- A random data key encrypts the secret.
- The data key is wrapped with the MASTER_KEY.
- Stored fields: cipherText, iv, tag, wrappedKey, wrappedKeyIv, wrappedKeyTag.

TODO: integrate with a managed KMS/HSM in production.

## Auth and RBAC
All admin endpoints require a session token (Bearer). RBAC checks permission keys per role.

## Webhooks
Webhooks must be verified. Storyblok verification is a placeholder and requires validation
against official docs.

## Logging
Do not log secrets or full credential payloads. The API avoids logging webhook bodies.
