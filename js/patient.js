import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

import { logAction } from "./logger.js";

window.addPatient = async function () {
  const name = document.getElementById("pname").value;
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const contact = document.getElementById("contact").value;

  if (!name || !age || !contact) {
    alert("Please fill all fields");
    return;
  }

  const tokenNumber = Date.now();

  try {
    const patientRef = await addDoc(collection(db, "patients"), {
      name,
      age,
      gender,
      contact,
      token: tokenNumber,
      createdAt: serverTimestamp()
    });

    await addDoc(collection(db, "tokens"), {
      patientId: patientRef.id,
      token: tokenNumber,
      status: "waiting",
      createdAt: serverTimestamp()
    });

    const user = auth.currentUser;

    if (user) {
      await logAction(user.uid, "PATIENT_ADDED", `Token ${tokenNumber}`);
    }

    alert("Patient added!\nToken: " + tokenNumber);
    window.location.href = "receptionist-dashboard.html";

  } catch (error) {
    alert(error.message);
  }
}
  


  

  