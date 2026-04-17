import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const tokenList = document.getElementById("tokenList");

onSnapshot(collection(db, "tokens"), (snapshot) => {
  tokenList.innerHTML = "";

  if (snapshot.empty) {
    tokenList.innerHTML = "<p>No tokens found</p>";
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

    tokenList.appendChild(card);
  });
});