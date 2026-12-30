
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { db, auth } from "./firebase.js";

const dailyForm = document.getElementById("dailyQuestionForm");
const dailyAnswer = document.getElementById("dailyAnswer");
const studentName = document.getElementById("studentName");
const dailyFeedback = document.getElementById("dailyFeedback");
const dailySubmitButton = document.getElementById("dailySubmitButton");

if (!dailyForm || !dailyAnswer || !studentName ||
    !dailyFeedback || !dailySubmitButton) {
  throw new Error("Daily question form elements are missing.");
}

dailyForm.addEventListener("submit", async (event) => {
  event.preventDefault();

 const answer = dailyAnswer.value.trim();
const name = studentName.value.trim();

if (!name) {
  dailyFeedback.textContent = "Please enter your name.";
  return;
}

if (!answer) {
  dailyFeedback.textContent = "Please enter an answer.";
  return;
}

  if (!answer) {
    dailyFeedback.textContent = "Please enter an answer.";
    return;
  }

  dailySubmitButton.disabled = true;
  dailyFeedback.textContent = "Submitting your answer...";

  try {
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }

    await addDoc(collection(db, "submissions"), {
  studentId: auth.currentUser.uid,
  studentName: name,
  questionId: "daily-question-001",
  answer: answer,
  submittedAt: serverTimestamp()

    });

    dailyFeedback.textContent =
      "Your answer has been submitted successfully!";

    dailyAnswer.value = "";

  } catch (error) {
    console.error("Firestore submission error:", error);

    dailyFeedback.textContent =
      "Submission failed: " + error.message;

  } finally {
    dailySubmitButton.disabled = false;
  }
});
