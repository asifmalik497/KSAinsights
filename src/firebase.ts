import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, memoryLocalCache, doc, getDoc } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDK with robust in-memory cache and auto-detect long-polling to prevent 10s backend timeouts
const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  localCache: memoryLocalCache(),
  experimentalAutoDetectLongPolling: true
}, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Quota, Unavailable Backend & Resilient Offline State Management
let quotaExceededCache = false;

// Clear any stale quota flag from older sessions
try {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem('firestore_quota_exceeded');
  }
} catch (_) {}

export function isQuotaError(error: any): boolean {
  if (!error) return false;
  const msg = typeof error === 'string' ? error : (error.message || String(error));
  return (
    msg.includes('Quota limit exceeded') ||
    msg.includes('Quota exceeded') ||
    msg.includes('resource-exhausted') ||
    msg.includes('Free daily read units') ||
    msg.includes('free tier database') ||
    error.code === 'resource-exhausted'
  );
}

export function isIdleStreamCancel(error: any): boolean {
  if (!error) return false;
  const msg = typeof error === 'string' ? error : (error.message || String(error));
  return (
    error.code === 1 ||
    error.code === 'cancelled' ||
    msg.includes('Disconnecting idle stream') ||
    msg.includes('Timed out waiting for new targets') ||
    msg.includes('CANCELLED')
  );
}

export function setQuotaExceeded(exceeded: boolean = true) {
  quotaExceededCache = exceeded;
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (exceeded) {
        sessionStorage.setItem('firestore_quota_exceeded', 'true');
      } else {
        sessionStorage.removeItem('firestore_quota_exceeded');
      }
    }
  } catch (_) {}
}

export function isQuotaExceeded(): boolean {
  return quotaExceededCache;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  if (isQuotaError(error)) {
    setQuotaExceeded(true);
    console.warn(`[Firestore Quota] Free tier daily limit reached during ${operationType} on ${path}. Falling back to cached/fallback state.`);
    return;
  }
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
