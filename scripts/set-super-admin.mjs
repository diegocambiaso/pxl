// Asigna la marca superAdmin a una cuenta y guarda su UID y correo en /adminConfig/superAdmin.
// Uso (ejecútalo tú, con tus credenciales de Google Cloud):
//   node scripts/set-super-admin.mjs <uid> <correo>
// Después de ejecutarlo, cierra sesión y vuelve a entrar en la app para que el nuevo token incluya la marca.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const [uid, email] = process.argv.slice(2);
if (!uid || !email) {
  console.error('Uso: node scripts/set-super-admin.mjs <uid> <correo>');
  process.exit(1);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfgPath = path.join(root, 'firebase-applet-config.json');
const cfg = existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, 'utf8')) : {};
const projectId = process.env.GOOGLE_CLOUD_PROJECT || cfg.projectId;

const app = getApps().length ? getApps()[0] : initializeApp({ projectId });
const auth = getAuth(app);
const db = getFirestore(app, cfg.firestoreDatabaseId || 'pixelco-portal-db');

const user = await auth.getUser(uid);
if ((user.email || '').toLowerCase() !== email.toLowerCase()) {
  console.error('El correo no coincide con la cuenta de ese UID. No se hizo ningún cambio.');
  process.exit(1);
}

await auth.setCustomUserClaims(uid, { ...(user.customClaims || {}), superAdmin: true });
await db.collection('adminConfig').doc('superAdmin').set({
  uid,
  email: email.toLowerCase(),
  updatedAt: new Date().toISOString(),
});
console.log('Listo: marca superAdmin asignada y adminConfig/superAdmin actualizado.');
