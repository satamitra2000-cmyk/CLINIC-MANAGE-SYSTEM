import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

import { logAction } from "./logger.js";

// ✅ GLOBAL
window.generateBill = async function () {
  const token = document.getElementById("token").value;
  const consultation = Number(document.getElementById("consultation").value);
  const medicine = Number(document.getElementById("medicine").value);

  if (!token || consultation <= 0 || medicine < 0) {
    alert("Invalid input");
    return;
  }

  const total = consultation + medicine;

  try {
    await addDoc(collection(db, "bills"), {
      token: Number(token),
      consultationFee: consultation,
      medicineCharge: medicine,
      totalAmount: total,
      createdAt: serverTimestamp()
    });

    const user = auth.currentUser;
    if (user) {
      await logAction(user.uid, "BILL_GENERATED", `Token ${token}, ₹${total}`);
    }

    alert(`Bill Generated\nTotal: ₹${total}`);
    window.location.href = "receptionist-dashboard.html";

  } catch (error) {
    alert(error.message);
  }
};