/* Firebase integration for Pandit Dharmendra Website.
 * Public web config only. Security is enforced by Firestore Rules.
 */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyDFUjiTXqwGPD-Y3NYcbl7VAlQ6aXusYPI",
    authDomain: "pandit-dharmendra-website.firebaseapp.com",
    projectId: "pandit-dharmendra-website",
    storageBucket: "pandit-dharmendra-website.firebasestorage.app",
    messagingSenderId: "1067988447345",
    appId: "1:1067988447345:web:53732bf0333024858aebd0"
  };
  const ADMIN_UID = "TrEVg9S0rafEvubR8Y8C3QXAuL42";
  if (!window.firebase || !window.firebase.initializeApp) {
    console.error("Firebase SDK did not load. Check internet connection.");
    return;
  }
  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const db = firebase.firestore();
  const storage = firebase.storage();
  let applyingRemote = false;
  let appointmentsUnsub = null;
  let historyUnsub = null;
  // Track every Firestore write so overlapping localStorage writes cannot hide failures.
  const pendingCloudSaves = [];

  const read = key => { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (_) { return []; } };
  const writeRemoteSnapshot = (key, docs) => {
    applyingRemote = true;
    try { localStorage.setItem(key, JSON.stringify(docs)); }
    finally { applyingRemote = false; }
  };
  const isAdmin = () => !!auth.currentUser && auth.currentUser.uid === ADMIN_UID;

  window.firebaseAdminLogin = async (email, password) => {
    const result = await auth.signInWithEmailAndPassword(email, password);
    if (result.user.uid !== ADMIN_UID) {
      await auth.signOut();
      throw new Error("Yeh account website ka authorized Admin nahi hai.");
    }
    return result.user;
  };
  window.firebaseAdminLogout = () => {
    if (appointmentsUnsub) appointmentsUnsub();
    if (historyUnsub) historyUnsub();
    appointmentsUnsub = historyUnsub = null;
    auth.signOut().catch(console.error);
  };

  async function publishLocalCollection(key, collection) {
    if (applyingRemote || !Array.isArray(collection)) return;
    const admin = isAdmin();
    const batch = db.batch();
    let count = 0;
    for (const item of collection) {
      if (!item || typeof item !== "object") continue;
      const clean = { ...item };
      const cloudId = clean._cloudId;
      delete clean._cloudId;
      // Link only newly created bookings to the currently authenticated Google customer.
      // Never link old records by phone number or modify an existing cloud booking here.
      if (key === "appointments" && !cloudId && auth.currentUser) {
        let customerSession = null;
        try { customerSession = JSON.parse(localStorage.getItem("customerSession") || "null"); } catch (_) {}
        if (customerSession && customerSession.authUid === auth.currentUser.uid) {
          clean.customerUid = auth.currentUser.uid;
          clean.customerEmail = String(auth.currentUser.email || customerSession.email || "");
        }
      }
      if (cloudId) {
        if (!admin) continue;
        batch.set(db.collection(key).doc(cloudId), clean, { merge: true }); count++;
      } else if (key === "appointments" || admin) {
        // Public users can only create appointments. Admin can also create history records.
        const ref = db.collection(key).doc();
        batch.set(ref, clean); item._cloudId = ref.id; count++;
      }
    }
    // Never delete remote documents by comparing with localStorage. Local data can be stale or partial.
    if (count) await batch.commit();
    if (key === "appointments" && count && !applyingRemote) {
      // Persist generated IDs locally without recursively triggering cloud writes.
      applyingRemote = true;
      try { localStorage.setItem(key, JSON.stringify(collection)); } finally { applyingRemote = false; }
    }
  }

  const originalSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    originalSetItem.call(this, key, value);
    if (this !== localStorage || applyingRemote || !["appointments", "historyAppointments"].includes(key)) return;
    let parsed;
    try { parsed = JSON.parse(value); } catch (_) { return; }
    const cloudSave = publishLocalCollection(key, parsed).catch(err => {
      console.error("Cloud save failed for " + key, err);
      window.dispatchEvent(new CustomEvent("firebase-save-error", { detail: err }));
      throw err;
    });
    pendingCloudSaves.push(cloudSave);
  };

  window.firebaseWaitForAuth = async () => {
    if (auth.currentUser) return auth.currentUser;
    return await new Promise(resolve => {
      const unsubscribe = auth.onAuthStateChanged(user => { unsubscribe(); resolve(user); });
    });
  };
  window.firebaseWaitForPendingSaves = async () => {
    // Include writes queued while an earlier batch is completing, and wait for
    // every write in each batch before returning the first failure.
    let firstError = null;
    while (pendingCloudSaves.length) {
      const currentBatch = pendingCloudSaves.splice(0, pendingCloudSaves.length);
      const results = await Promise.allSettled(currentBatch);
      for (const result of results) {
        if (result.status === "rejected" && !firstError) firstError = result.reason;
      }
    }
    if (firstError) throw firstError;
  };
  window.firebaseSaveCustomerProfile = async (profile) => {
    const user = await window.firebaseWaitForAuth();
    if (!user || !profile || profile.authUid !== user.uid) throw new Error("Customer authentication required");
    const safeProfile = {
      uid: user.uid,
      name: String(profile.name || user.displayName || "Customer"),
      email: String(user.email || profile.email || ""),
      phone: String(profile.phone || ""),
      photo: String(profile.photo || user.photoURL || ""),
      provider: "google",
      emailVerified: !!user.emailVerified,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection("customers").doc(user.uid).set(safeProfile, { merge: true });
    return safeProfile;
  };

  window.firebaseGetCustomerBookings = async () => {
    const user = auth.currentUser;
    if (!user) throw new Error("Customer login required");
    const [active, history] = await Promise.all([
      db.collection("appointments").where("customerUid", "==", user.uid).get(),
      db.collection("historyAppointments").where("customerUid", "==", user.uid).get()
    ]);
    return [...active.docs, ...history.docs].map(d => ({ ...d.data(), _cloudId: d.id }));
  };

  window.firebaseLoadAdminData = async () => {
    if (!isAdmin()) throw new Error("Admin authentication required");
    const [appointments, history] = await Promise.all([
      db.collection("appointments").get(),
      db.collection("historyAppointments").get()
    ]);
    writeRemoteSnapshot("appointments", appointments.docs.map(d => ({ ...d.data(), _cloudId: d.id })));
    writeRemoteSnapshot("historyAppointments", history.docs.map(d => ({ ...d.data(), _cloudId: d.id })));
    // Legacy bookings are intentionally not auto-linked by typed phone number.
    // Phone entry is not OTP verification; auto-linking could expose another person's history.
    // An Admin must verify ownership before assigning customerUid to a legacy record.
    if (appointmentsUnsub) appointmentsUnsub();
    if (historyUnsub) historyUnsub();
    appointmentsUnsub = db.collection("appointments").onSnapshot(snap => {
      writeRemoteSnapshot("appointments", snap.docs.map(d => ({ ...d.data(), _cloudId: d.id })));
      if (typeof renderBookings === "function") { renderBookings(); updateDashboard(); renderCalendar(); }
    }, console.error);
    historyUnsub = db.collection("historyAppointments").onSnapshot(snap => {
      writeRemoteSnapshot("historyAppointments", snap.docs.map(d => ({ ...d.data(), _cloudId: d.id })));
      if (typeof renderHistory === "function") { renderHistory(); updateDashboard(); }
    }, console.error);
  };

  auth.onAuthStateChanged(user => {
    if (user && user.uid === ADMIN_UID) {
      // Admin data listeners start after explicit login flow.
    } else {
      if (appointmentsUnsub) appointmentsUnsub();
      if (historyUnsub) historyUnsub();
      appointmentsUnsub = historyUnsub = null;
    }
  });
  window.addEventListener("firebase-save-error", () => {
    if (typeof showToast === "function") showToast("Cloud save failed. Internet/Firestore Rules check karein.");
  });
  window.firebaseDb = db;
  window.firebaseAuth = auth;
  window.firebaseStorage = storage;
  window.firebaseIsAdmin = isAdmin;
})();
