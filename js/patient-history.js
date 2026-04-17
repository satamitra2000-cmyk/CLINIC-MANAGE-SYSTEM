import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const historyList = document.getElementById("historyList");

onSnapshot(collection(db, "prescriptions"), (snapshot) => {
  historyList.innerHTML = "";

  if (snapshot.empty) {
    historyList.innerHTML = "<p>No history available</p>";
    return;
  }

  snapshot.forEach((d) => {
    const data = d.data();

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h2>Token: ${data.token}</h2>
      <p><b>Diagnosis:</b> ${data.diagnosis}</p>
      <p><b>Medicines:</b> ${data.medicines}</p>
      <p><b>Advice:</b> ${data.advice}</p>
    `;

    historyList.appendChild(card);
  });
});