import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ✅ Wait for Firebase to be initialized (window.db is set in index.html)
window.addEventListener('DOMContentLoaded', async () => {
  try {
    if (window.db) {
      await addDoc(collection(window.db, "test"), {
        message: "Firebase works!",
        timestamp: new Date()
      });
      console.log("✓ Firebase connection successful!");
    } else {
      console.warn("⚠ Firebase database not initialized yet");
    }
  } catch (error) {
    console.error("✗ Firebase error:", error);
  }
});
