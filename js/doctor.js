import { db } from "./firebase.js";

import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const patientList = document.getElementById("patientList");

const q = query(
  collection(db, "tokens"),
  where("status", "==", "waiting"),
  orderBy("createdAt")
);

onSnapshot(q, async (snapshot) => {
  patientList.innerHTML = "";

  for (const d of snapshot.docs) {
    const data = d.data();

    const patientDoc = await getDoc(doc(db, "patients", data.patientId));
    const p = patientDoc.data();

    patientList.innerHTML += `
      <div class="card">
        <h2>Token: ${data.token}</h2>
        <p>Name: ${p.name}</p>
        <p>Age: ${p.age}</p>
        <p>Gender: ${p.gender}</p>

        <a href="add-prescription.html?token=${data.token}">
          <button>Add Prescription</button>
        </a>
      </div>
    `;
  }
});