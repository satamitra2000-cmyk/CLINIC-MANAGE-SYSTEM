import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

import { logAction } from "./logger.js";

// ✅ GLOBAL
window.addPrescription = async function () {
  const token = document.getElementById("token").value;
  const diagnosis = document.getElementById("diagnosis").value;
  const medicines = document.getElementById("medicines").value;
  const advice = document.getElementById("advice").value;

  if (!token || !diagnosis) {
    alert("Token and diagnosis required");
    return;
  }

  try {
    await addDoc(collection(db, "prescriptions"), {
      token: Number(token),
      diagnosis,
      medicines,
      advice,
      createdAt: serverTimestamp()
    });

    // ✅ Update token status
    const q = query(
      collection(db, "tokens"),
      where("token", "==", Number(token))
    );

    const snapshot = await getDocs(q);

    snapshot.forEach(async (d) => {
      await updateDoc(doc(db, "tokens", d.id), {
        status: "completed"
      });
    });

    const user = auth.currentUser;
    if (user) {
      await logAction(user.uid, "PRESCRIPTION_ADDED", `Token ${token}`);
    }

    alert("Prescription saved");
    window.location.href = "doctor-dashboard.html";

  } catch (error) {
    alert(error.message);
  }
};