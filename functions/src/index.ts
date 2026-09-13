import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { setGlobalOptions } from 'firebase-functions/v2/options';

initializeApp();
setGlobalOptions({ maxInstances: 10, region: 'europe-west1' });

const db = getFirestore();

type AccountStatus = 'approved' | 'rejected';
type ApplicationDecision = 'approved' | 'rejected';
type MembershipStatus = 'none' | 'plus';

function requireAdmin(
  request: { auth?: { token: Record<string, unknown>; uid: string } | null },
): string {
  if (request.auth?.token.admin !== true) {
    throw new HttpsError('permission-denied', 'Bu işlem yalnızca sistem yöneticileri içindir.');
  }

  const uid = request.auth.uid;
  if (uid.length === 0) {
    throw new HttpsError('unauthenticated', 'Geçerli bir yönetici oturumu gerekli.');
  }

  return uid;
}

function requireString(value: unknown, fieldName: string, maxLength = 250): string {
  if (typeof value !== 'string') {
    throw new HttpsError('invalid-argument', `${fieldName} metin olmalıdır.`);
  }

  const normalized = value.trim();
  if (normalized.isEmpty || normalized.length > maxLength) {
    throw new HttpsError('invalid-argument', `${fieldName} geçerli bir uzunlukta değildir.`);
  }

  return normalized;
}

function requireEnum<T extends string>(
  value: unknown,
  fieldName: string,
  allowedValues: readonly T[],
): T {
  if (typeof value !== 'string' || !allowedValues.includes(value as T)) {
    throw new HttpsError('invalid-argument', `${fieldName} geçerli bir değer değildir.`);
  }

  return value as T;
}

async function writeAuditLog(
  actorUid: string,
  action: string,
  targetUid: string,
  metadata: Record<string, string>,
): Promise<void> {
  await db.collection('auditLogs').add({
    action,
    actorUid,
    createdAt: FieldValue.serverTimestamp(),
    metadata,
    targetUid,
  });
}

/**
 * Approves or rejects an account. Role and membership are intentionally not
 * accepted from the caller, so account approval cannot elevate privileges.
 */
export const reviewUserAccount = onCall(async (request) => {
  const actorUid = requireAdmin(request);
  const targetUid = requireString(request.data?.uid, 'uid', 128);
  const accountStatus = requireEnum<AccountStatus>(
    request.data?.accountStatus,
    'accountStatus',
    ['approved', 'rejected'],
  );

  const userReference = db.collection('users').doc(targetUid);
  const userSnapshot = await userReference.get();
  if (!userSnapshot.exists) {
    throw new HttpsError('not-found', 'Kullanıcı profili bulunamadı.');
  }

  await userReference.update({
    accountStatus,
    updatedAt: FieldValue.serverTimestamp(),
  });
  await writeAuditLog(actorUid, 'user-account-reviewed', targetUid, { accountStatus });

  return { accountStatus, uid: targetUid };
});

/**
 * Decides a contractor application. Only the privileged backend can change a
 * user from citizen to contractor or alter the application decision.
 */
export const reviewContractorApplication = onCall(async (request) => {
  const actorUid = requireAdmin(request);
  const targetUid = requireString(request.data?.uid, 'uid', 128);
  const decision = requireEnum<ApplicationDecision>(
    request.data?.decision,
    'decision',
    ['approved', 'rejected'],
  );

  const userReference = db.collection('users').doc(targetUid);
  const applicationReference = db.collection('contractorApplications').doc(targetUid);

  await db.runTransaction(async (transaction) => {
    const userSnapshot = await transaction.get(userReference);
    const applicationSnapshot = await transaction.get(applicationReference);

    if (!userSnapshot.exists) {
      throw new HttpsError('not-found', 'Kullanıcı profili bulunamadı.');
    }
    if (!applicationSnapshot.exists) {
      throw new HttpsError('not-found', 'Müteahhit başvurusu bulunamadı.');
    }
    if (userSnapshot.data()?.accountStatus !== 'approved') {
      throw new HttpsError('failed-precondition', 'Hesap onaylanmadan müteahhit başvurusu karara bağlanamaz.');
    }

    transaction.update(applicationReference, {
      reviewedAt: FieldValue.serverTimestamp(),
      reviewedBy: actorUid,
      status: decision,
      updatedAt: FieldValue.serverTimestamp(),
    });
    transaction.update(userReference, {
      contractorApplicationStatus: decision,
      role: decision === 'approved' ? 'contractor' : 'citizen',
      updatedAt: FieldValue.serverTimestamp(),
    });
  });

  await writeAuditLog(actorUid, 'contractor-application-reviewed', targetUid, { decision });
  return { decision, uid: targetUid };
});

/**
 * Assigns or removes Plus membership. The operation is deliberately backend
 * only; neither the Flutter client nor Firestore rules can self-upgrade it.
 */
export const setMembership = onCall(async (request) => {
  const actorUid = requireAdmin(request);
  const targetUid = requireString(request.data?.uid, 'uid', 128);
  const membershipStatus = requireEnum<MembershipStatus>(
    request.data?.membershipStatus,
    'membershipStatus',
    ['none', 'plus'],
  );

  const userReference = db.collection('users').doc(targetUid);
  const userSnapshot = await userReference.get();
  const user = userSnapshot.data();
  if (!userSnapshot.exists || user == null) {
    throw new HttpsError('not-found', 'Kullanıcı profili bulunamadı.');
  }
  if (
    membershipStatus === 'plus' &&
    (user.role !== 'contractor' || user.accountStatus !== 'approved' || user.contractorApplicationStatus !== 'approved')
  ) {
    throw new HttpsError('failed-precondition', 'Plus üyelik yalnızca onaylı müteahhitlere verilebilir.');
  }

  await userReference.update({
    membershipStatus,
    updatedAt: FieldValue.serverTimestamp(),
  });
  await writeAuditLog(actorUid, 'membership-updated', targetUid, { membershipStatus });

  return { membershipStatus, uid: targetUid };
});

/**
 * Custom claims can only be assigned by an existing administrator through the
 * Admin SDK. It cannot be invoked by a citizen or contractor.
 */
export const setAdministratorClaim = onCall(async (request) => {
  const actorUid = requireAdmin(request);
  const targetUid = requireString(request.data?.uid, 'uid', 128);
  const enabled = request.data?.enabled;
  if (typeof enabled !== 'boolean') {
    throw new HttpsError('invalid-argument', 'enabled boolean olmalıdır.');
  }

  const targetUser = await getAuth().getUser(targetUid);
  const existingClaims = targetUser.customClaims ?? {};
  await getAuth().setCustomUserClaims(targetUid, {
    ...existingClaims,
    admin: enabled,
  });
  await writeAuditLog(actorUid, 'administrator-claim-updated', targetUid, { enabled: String(enabled) });

  return { admin: enabled, uid: targetUid };
});
