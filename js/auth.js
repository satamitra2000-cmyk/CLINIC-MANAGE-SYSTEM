import { auth, db } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

import { logAction } from "./logger.js";

// ✅ MAKE FUNCTION GLOBAL
window.loginUser = async function (email, password, expectedRole) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      alert("User record not found");
      await signOut(auth);
      return;
    }

    const role = docSnap.data().role;

    if (role !== expectedRole) {
      alert("Access denied: Wrong role");
      await signOut(auth);
      return;
    }

    // ✅ Log action
    await logAction(user.uid, "LOGIN", `Login as ${role}`);

    // ✅ Redirect
    if (role === "doctor") {
      window.location.href = "doctor-dashboard.html";
    } else if (role === "receptionist") {
      window.location.href = "receptionist-dashboard.html";
    }

  } catch (error) {
    alert(error.message);
  }
};

// Logout
window.logoutUser = async function () {
  try {
    await signOut(auth);
    window.location.href = "index.html";
  } catch (error) {
    alert(error.message);
  }
};