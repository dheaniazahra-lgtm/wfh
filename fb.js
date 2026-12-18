import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence, inMemoryPersistence } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, ID_DOMAIN } from "./config.js";
export const app = initializeApp(firebaseConfig);
// Works in Chrome and also in in-app / lite browsers where some storage is missing
export const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence, inMemoryPersistence] });
export const db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
export const idToEmail = id => id.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "") + "@" + ID_DOMAIN;
export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const inr = n => "₹" + Number(n || 0).toLocaleString("en-IN");
// Fails a slow step after ms so the page can show a clear message instead of waiting forever
export const timeout = (promise, ms) => Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error("timeout"), { code: "timeout" })), ms))]);
