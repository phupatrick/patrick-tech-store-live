import { createRemoteJWKSet, jwtVerify } from 'jose';
import { createCatalogHandler } from '../lib/catalog.js';

const projectId = process.env.PREORDER_FIREBASE_PROJECT_ID;
const googleKeys = createRemoteJWKSet(new URL(
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
), { timeoutDuration: 5000 });

async function verifyIdentity(token) {
  const { payload } = await jwtVerify(token, googleKeys, {
    issuer: 'https://securetoken.google.com/' + projectId,
    audience: projectId,
    algorithms: ['RS256'],
    requiredClaims: ['sub', 'iat', 'exp', 'auth_time'],
  });
  const now = Math.floor(Date.now() / 1000);
  if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 128 ||
      !Number.isSafeInteger(payload.iat) || payload.iat > now ||
      !Number.isSafeInteger(payload.auth_time) || payload.auth_time > now) {
    throw new Error('Invalid Firebase identity');
  }
  return { ...payload, uid: payload.sub };
}

export default projectId
  ? createCatalogHandler({ verifyIdentity })
  : (_req, res) => res.status(503).json({ error: 'CATALOG_UNAVAILABLE' });
