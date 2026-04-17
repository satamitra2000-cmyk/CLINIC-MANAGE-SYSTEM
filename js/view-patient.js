import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const patientList = document.getElementById("patientList");

const q = collection(db, "tokens");

onSnapshot(q, (snapshot) => {
  patientList.innerHTML = "";

  if (snapshot.empty) {
    patientList.innerHTML = "<p>No patients in waiting queue</p>";
    return;
  }

  snapshot.forEach((d) => {
    const data = d.data();

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h2>Token No: ${data.token}</h2>
      <p>Status: ${data.status}</p>
    `;

    patientList.appendChild(card);
  });
});