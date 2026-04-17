import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

export async function logAction(userId, action, description) {
  try {
    await addDoc(collection(db, "logs"), {
      userId,
      action,
      description,
      timestamp: serverTimestamp()
    });
  } catch (err) {
    console.error("Logging failed:", err);
  }
}