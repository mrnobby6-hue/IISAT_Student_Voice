import { firebaseConfig, ADMIN_EMAILS } from "./config.js";

export const DEMO = firebaseConfig.apiKey.startsWith("PASTE");
const V = "https://www.gstatic.com/firebasejs/10.12.2/";
let auth, db, A, F;

export async function init() {
  if (DEMO) return;
  const [app, a, f] = await Promise.all([
    import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore.js")]);
  A = a; F = f;
  const fb = app.initializeApp(firebaseConfig);
  auth = A.getAuth(fb); db = F.getFirestore(fb);
}

export async function login() {
  if (DEMO) return { uid: "demo", email: "demo.student@gmail.com", displayName: "Demo Student" };
  const provider = new A.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return (await A.signInWithPopup(auth, provider)).user;
}
export async function logout() { if (!DEMO) await A.signOut(auth); }
export const isAdmin = u => DEMO || ADMIN_EMAILS.map(e => e.toLowerCase()).includes(u.email.toLowerCase());

const local = () => { try { return JSON.parse(localStorage.getItem("iisat") || "{}"); } catch { return {}; } };
const keep = d => { try { localStorage.setItem("iisat", JSON.stringify(d)); } catch {} };

export async function getMine(uid) {
  if (DEMO) return (local().responses || {})[uid] || null;
  const s = await F.getDoc(F.doc(db, "responses", uid));
  return s.exists() ? s.data() : null;
}
export async function submit(uid, data) {
  const row = { ...data, status: "Pending", reply: "" };
  if (DEMO) { const d = local(); (d.responses ||= {})[uid] = { ...row, date: new Date().toISOString() }; keep(d); return; }
  await F.setDoc(F.doc(db, "responses", uid), { ...row, date: F.serverTimestamp() });
}
export async function getAll() {
  if (DEMO) return Object.entries(local().responses || {}).map(([id, r]) => ({ id, ...r }));
  const s = await F.getDocs(F.collection(db, "responses"));
  return s.docs.map(x => ({ id: x.id, ...x.data(), date: x.data().date?.toDate().toISOString() || "" }));
}
export async function update(id, patch) {
  if (DEMO) { const d = local(); Object.assign(d.responses[id], patch); keep(d); return; }
  await F.updateDoc(F.doc(db, "responses", id), patch);
}
export async function getTotal() {
  if (DEMO) return local().total || 0;
  const s = await F.getDoc(F.doc(db, "settings", "main"));
  return s.exists() ? s.data().total : 0;
}
export async function setTotal(total) {
  if (DEMO) { const d = local(); d.total = total; keep(d); return; }
  await F.setDoc(F.doc(db, "settings", "main"), { total });
}
