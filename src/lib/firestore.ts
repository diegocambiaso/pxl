import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type {
  AgencyVerification,
  AppNotification,
  ContributorVerification,
  Edition,
  EditorMember,
  EditorRole,
  EditorScope,
  InternalNote,
  NotificationType,
  ProfileEditorialNote,
  PublishedUrls,
  Submission,
  SubmissionComment,
  SubmissionStatus,
  UserProfile,
} from '../types';

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) out[k] = stripUndefined(v);
    }
    return out as T;
  }
  return value;
}

function sortByIsoDesc<T extends { updatedAt?: string; createdAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ta = a.updatedAt || a.createdAt || '';
    const tb = b.updatedAt || b.createdAt || '';
    return tb.localeCompare(ta);
  });
}

function sortByCreatedAsc<T extends { createdAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}`);
  }
}

export function subscribeUserProfile(
  uid: string,
  onData: (profile: UserProfile | null) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => onData(snap.exists() ? (snap.data() as UserProfile) : null),
    (err) => handleFirestoreError(err, OperationType.GET, `users/${uid}`),
  );
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const path = `users/${profile.uid}`;
  try {
    await setDoc(doc(db, 'users', profile.uid), stripUndefined(profile));
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateProfileVerification(
  uid: string,
  track: 'contributor' | 'agency',
  status: ContributorVerification | AgencyVerification,
  targetUserProfile: UserProfile,
  actorUid: string,
): Promise<void> {
  const now = new Date().toISOString();
  const field = track === 'contributor' ? 'contributorProfile' : 'agencyProfile';
  const existing = targetUserProfile[field];
  if (!existing) return;
  try {
    await updateDoc(doc(db, 'users', uid), {
      [`${field}.verificationStatus`]: status,
      updatedAt: now,
    });
    await createNotification({
      audience: 'user',
      recipientUid: uid,
      targetEditions: existing.editions.length ? existing.editions : ['pixelcoblog.com'],
      type: 'profile_verified',
      title: 'Estado de verificación actualizado',
      message: `Tu perfil de ${track === 'contributor' ? 'colaborador' : 'agencia/empresa'} ahora figura como: ${status}.`,
      read: false,
      actorUid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export function subscribeAllUsers(onData: (users: UserProfile[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, 'users'),
    (snap) => onData(sortByIsoDesc(snap.docs.map((d) => d.data() as UserProfile))),
    (err) => handleFirestoreError(err, OperationType.LIST, 'users'),
  );
}

export function subscribeProfileEditorialNotes(
  uid: string,
  onData: (notes: ProfileEditorialNote[]) => void,
): Unsubscribe {
  const path = `users/${uid}/editorialNotes`;
  return onSnapshot(
    collection(db, 'users', uid, 'editorialNotes'),
    (snap) =>
      onData(
        sortByCreatedAsc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProfileEditorialNote, 'id'>) }))),
      ),
    (err) => handleFirestoreError(err, OperationType.LIST, path),
  );
}

export async function addProfileEditorialNote(
  uid: string,
  note: Omit<ProfileEditorialNote, 'id' | 'createdAt'>,
): Promise<void> {
  const path = `users/${uid}/editorialNotes`;
  try {
    await addDoc(collection(db, 'users', uid, 'editorialNotes'), {
      ...stripUndefined(note),
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function getEditorMember(emailLower: string): Promise<EditorMember | null> {
  const path = `editors/${emailLower}`;
  try {
    const snap = await getDoc(doc(db, 'editors', emailLower));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<EditorMember, 'id'>) };
  } catch (err) {
    console.warn('Editor lookup returned non-member or denied:', err);
    return null;
  }
}

export function subscribeEditors(onData: (editors: EditorMember[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, 'editors'),
    (snap) =>
      onData(
        snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<EditorMember, 'id'>) }))
          .sort((a, b) => a.email.localeCompare(b.email)),
      ),
    (err) => handleFirestoreError(err, OperationType.LIST, 'editors'),
  );
}

export async function upsertEditorMember(data: {
  email: string;
  name: string;
  role: EditorRole;
  scopes: EditorScope[];
  addedBy: string;
}): Promise<void> {
  if (!data.scopes || data.scopes.length === 0) {
    throw new Error('At least one editorial scope is required.');
  }
  const emailLower = data.email.trim().toLowerCase();
  const path = `editors/${emailLower}`;
  const now = new Date().toISOString();
  try {
    const existing = await getDoc(doc(db, 'editors', emailLower));
    await setDoc(doc(db, 'editors', emailLower), {
      email: emailLower,
      name: data.name.trim(),
      role: data.role,
      scopes: data.role === 'admin' ? ['all'] : data.scopes,
      addedBy: data.addedBy,
      createdAt: existing.exists() ? (existing.data().createdAt as string) || now : now,
      updatedAt: now,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function removeEditorMember(emailLower: string): Promise<void> {
  const path = `editors/${emailLower}`;
  try {
    await deleteDoc(doc(db, 'editors', emailLower));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeMySubmissions(
  uid: string,
  onData: (items: Submission[]) => void,
): Unsubscribe {
  const q = query(collection(db, 'submissions'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) =>
      onData(sortByIsoDesc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Submission, 'id'>) })))),
    (err) => handleFirestoreError(err, OperationType.LIST, 'submissions'),
  );
}

export function subscribeScopedSubmissions(
  scopes: EditorScope[],
  onData: (items: Submission[]) => void,
): Unsubscribe {
  if (scopes.includes('all')) {
    return onSnapshot(
      collection(db, 'submissions'),
      (snap) =>
        onData(sortByIsoDesc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Submission, 'id'>) })))),
      (err) => handleFirestoreError(err, OperationType.LIST, 'submissions'),
    );
  }
  const buckets = new Map<string, Map<string, Submission>>();
  const emit = () => {
    const merged = new Map<string, Submission>();
    buckets.forEach((b) => b.forEach((v, k) => merged.set(k, v)));
    onData(sortByIsoDesc([...merged.values()]));
  };
  const unsubs: Unsubscribe[] = [];
  const register = (key: string, q: ReturnType<typeof query>) => {
    buckets.set(key, new Map());
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          const map = new Map<string, Submission>();
          snap.docs.forEach((d) => map.set(d.id, { id: d.id, ...(d.data() as Omit<Submission, 'id'>) }));
          buckets.set(key, map);
          emit();
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'submissions'),
      ),
    );
  };
  if (scopes.includes('es')) {
    register('es', query(collection(db, 'submissions'), where('targetEditions', 'array-contains', 'pixelcoblog.com')));
  }
  if (scopes.includes('it')) {
    register('it', query(collection(db, 'submissions'), where('targetEditions', 'array-contains', 'pixelco.it')));
  }
  if (scopes.includes('commercial')) {
    register('commercial', query(collection(db, 'submissions'), where('submissionType', 'in', ['sponsored', 'advertising'])));
  }
  return () => unsubs.forEach((u) => u());
}

export function subscribeSubmission(
  submissionId: string,
  onData: (item: Submission | null) => void,
): Unsubscribe {
  const path = `submissions/${submissionId}`;
  return onSnapshot(
    doc(db, 'submissions', submissionId),
    (snap) =>
      onData(snap.exists() ? { id: snap.id, ...(snap.data() as Omit<Submission, 'id'>) } : null),
    (err) => handleFirestoreError(err, OperationType.GET, path),
  );
}

export async function createSubmission(
  data: Omit<Submission, 'id' | 'status' | 'statusUpdatedAt' | 'createdAt' | 'updatedAt'>,
): Promise<string> {
  const now = new Date().toISOString();
  const payload = stripUndefined({
    ...data,
    status: 'received' as SubmissionStatus,
    statusUpdatedAt: now,
    createdAt: now,
    updatedAt: now,
  });
  try {
    const ref = await addDoc(collection(db, 'submissions'), payload);
    await createNotification({
      audience: 'editorial',
      recipientUid: 'editorial',
      targetEditions: data.targetEditions,
      isCommercial: data.submissionType === 'sponsored' || data.submissionType === 'advertising',
      type: 'submission_created',
      title: `Nuevo envío: ${data.submissionType}`,
      message: `${data.ownerName} envió "${data.title.slice(0, 120)}"`,
      submissionId: ref.id,
      read: false,
      actorUid: data.ownerId,
    });
    return ref.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'submissions');
  }
}

const CLEARABLE_SUBMISSION_OPTIONALS = [
  'indicativeRate',
  'commercialBudget',
  'desiredDates',
  'brandOrClient',
  'marketRegion',
  'embargoDateTime',
  'embargoTimezone',
  'embargoInstantIso',
  'pressContactNotes',
  'aiDisclosureDetails',
  'conflictOfInterest',
] as const;

export async function ownerUpdateSubmission(
  submissionId: string,
  ownerId: string,
  ownerName: string,
  data: Partial<Submission>,
  resubmit: boolean,
): Promise<void> {
  const now = new Date().toISOString();
  const path = `submissions/${submissionId}`;
  const patch: Record<string, unknown> = {
    ...stripUndefined({
      ...data,
      ...(resubmit ? { status: 'received' as SubmissionStatus, statusUpdatedAt: now } : {}),
      updatedAt: now,
    }),
  };
  for (const key of CLEARABLE_SUBMISSION_OPTIONALS) {
    if (key in data && data[key] === undefined) {
      patch[key] = deleteField();
    }
  }
  if (data.hasEmbargo === false) {
    patch.embargoDateTime = deleteField();
    patch.embargoTimezone = deleteField();
    patch.embargoInstantIso = deleteField();
  }
  try {
    await updateDoc(doc(db, 'submissions', submissionId), patch);
    if (resubmit && data.targetEditions && data.title) {
      await createNotification({
        audience: 'editorial',
        recipientUid: 'editorial',
        targetEditions: data.targetEditions,
        isCommercial: data.submissionType === 'sponsored' || data.submissionType === 'advertising',
        type: 'submission_created',
        title: 'Envío reenviado tras cambios',
        message: `${ownerName} actualizó y reenvió "${data.title.slice(0, 120)}"`,
        submissionId,
        read: false,
        actorUid: ownerId,
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function editorUpdateSubmissionStatus(
  submission: Submission,
  status: SubmissionStatus,
  publishedUrls: PublishedUrls,
  editorEmail: string,
  actorUid: string,
): Promise<void> {
  const now = new Date().toISOString();
  const path = `submissions/${submission.id}`;
  const cleanUrls: PublishedUrls = {};
  if (publishedUrls.es?.trim()) cleanUrls.es = publishedUrls.es.trim();
  if (publishedUrls.it?.trim()) cleanUrls.it = publishedUrls.it.trim();

  try {
    await updateDoc(doc(db, 'submissions', submission.id), stripUndefined({
      status,
      publishedUrls: Object.keys(cleanUrls).length ? cleanUrls : {},
      assignedEditorEmail: editorEmail.trim().toLowerCase(),
      statusUpdatedAt: now,
      updatedAt: now,
    }));
    await createNotification({
      audience: 'user',
      recipientUid: submission.ownerId,
      targetEditions: submission.targetEditions,
      isCommercial: submission.submissionType === 'sponsored' || submission.submissionType === 'advertising',
      type: 'status_changed',
      title: `Actualización de estado: ${status}`,
      message: `Tu envío "${submission.title.slice(0, 120)}" cambió a estado ${status}.`,
      submissionId: submission.id,
      read: false,
      actorUid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeComments(
  submissionId: string,
  onData: (comments: SubmissionComment[]) => void,
): Unsubscribe {
  const path = `submissions/${submissionId}/comments`;
  return onSnapshot(
    collection(db, 'submissions', submissionId, 'comments'),
    (snap) =>
      onData(
        sortByCreatedAsc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SubmissionComment, 'id'>) }))),
      ),
    (err) => handleFirestoreError(err, OperationType.LIST, path),
  );
}

export async function addComment(
  submission: Submission,
  comment: Omit<SubmissionComment, 'id' | 'createdAt'>,
): Promise<void> {
  const path = `submissions/${submission.id}/comments`;
  const isCommercial =
    submission.submissionType === 'sponsored' || submission.submissionType === 'advertising';
  try {
    await addDoc(collection(db, 'submissions', submission.id, 'comments'), {
      ...comment,
      createdAt: new Date().toISOString(),
    });
    if (comment.authorRole === 'editor') {
      await createNotification({
        audience: 'user',
        recipientUid: submission.ownerId,
        targetEditions: submission.targetEditions,
        isCommercial,
        type: 'comment_added',
        title: 'Nuevo mensaje de la redacción',
        message: `${comment.authorName} comentó en "${submission.title.slice(0, 100)}"`,
        submissionId: submission.id,
        read: false,
        actorUid: comment.authorUid,
      });
    } else {
      await createNotification({
        audience: 'editorial',
        recipientUid: 'editorial',
        targetEditions: submission.targetEditions,
        isCommercial,
        type: 'comment_added',
        title: 'Respuesta de autor / agencia',
        message: `${comment.authorName} respondió en "${submission.title.slice(0, 100)}"`,
        submissionId: submission.id,
        read: false,
        actorUid: comment.authorUid,
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export function subscribeInternalNotes(
  submissionId: string,
  onData: (notes: InternalNote[]) => void,
): Unsubscribe {
  const path = `submissions/${submissionId}/internalNotes`;
  return onSnapshot(
    collection(db, 'submissions', submissionId, 'internalNotes'),
    (snap) =>
      onData(
        sortByCreatedAsc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InternalNote, 'id'>) }))),
      ),
    (err) => handleFirestoreError(err, OperationType.LIST, path),
  );
}

export async function addInternalNote(
  submissionId: string,
  note: Omit<InternalNote, 'id' | 'createdAt'>,
): Promise<void> {
  const path = `submissions/${submissionId}/internalNotes`;
  try {
    await addDoc(collection(db, 'submissions', submissionId, 'internalNotes'), {
      ...note,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function createNotification(data: {
  audience: 'user' | 'editorial';
  recipientUid: string;
  targetEditions: Edition[];
  isCommercial?: boolean;
  type: NotificationType;
  title: string;
  message: string;
  submissionId?: string;
  read: boolean;
  actorUid: string;
}): Promise<void> {
  try {
    await addDoc(
      collection(db, 'notifications'),
      stripUndefined({
        ...data,
        title: data.title.slice(0, 160),
        message: data.message.slice(0, 500),
        createdAt: new Date().toISOString(),
      }),
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'notifications');
  }
}

export function subscribeUserNotifications(
  uid: string,
  onData: (items: AppNotification[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'notifications'),
    where('audience', '==', 'user'),
    where('recipientUid', '==', uid),
  );
  return onSnapshot(
    q,
    (snap) =>
      onData(
        sortByIsoDesc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AppNotification, 'id'>) }))),
      ),
    (err) => handleFirestoreError(err, OperationType.LIST, 'notifications'),
  );
}

export function subscribeEditorialNotifications(
  scopes: EditorScope[],
  onData: (items: AppNotification[]) => void,
): Unsubscribe {
  if (scopes.includes('all')) {
    const q = query(collection(db, 'notifications'), where('audience', '==', 'editorial'));
    return onSnapshot(
      q,
      (snap) =>
        onData(
          sortByIsoDesc(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AppNotification, 'id'>) }))),
        ),
      (err) => handleFirestoreError(err, OperationType.LIST, 'notifications'),
    );
  }
  const buckets = new Map<string, Map<string, AppNotification>>();
  const emit = () => {
    const merged = new Map<string, AppNotification>();
    buckets.forEach((b) => b.forEach((v, k) => merged.set(k, v)));
    onData(sortByIsoDesc([...merged.values()]));
  };
  const unsubs: Unsubscribe[] = [];
  const register = (key: string, q: ReturnType<typeof query>) => {
    buckets.set(key, new Map());
    unsubs.push(
      onSnapshot(
        q,
        (snap) => {
          const map = new Map<string, AppNotification>();
          snap.docs.forEach((d) =>
            map.set(d.id, { id: d.id, ...(d.data() as Omit<AppNotification, 'id'>) }),
          );
          buckets.set(key, map);
          emit();
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'notifications'),
      ),
    );
  };
  if (scopes.includes('es')) {
    register(
      'es',
      query(
        collection(db, 'notifications'),
        where('audience', '==', 'editorial'),
        where('targetEditions', 'array-contains', 'pixelcoblog.com'),
      ),
    );
  }
  if (scopes.includes('it')) {
    register(
      'it',
      query(
        collection(db, 'notifications'),
        where('audience', '==', 'editorial'),
        where('targetEditions', 'array-contains', 'pixelco.it'),
      ),
    );
  }
  if (scopes.includes('commercial')) {
    register(
      'commercial',
      query(
        collection(db, 'notifications'),
        where('audience', '==', 'editorial'),
        where('isCommercial', '==', true),
      ),
    );
  }
  return () => unsubs.forEach((u) => u());
}

export async function markNotificationRead(id: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'notifications', id), { read: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `notifications/${id}`);
  }
}
