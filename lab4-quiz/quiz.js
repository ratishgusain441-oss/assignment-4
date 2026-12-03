// =====================================================
// Lab 4 - JavaScript Console Quiz Game
// Run: open browser console (F12), paste this code, press Enter.
// =====================================================

// 1. Array of question objects (question + answer + hint)
const quizQuestions = [
  { question: "What does HTML stand for?",
    answer: "hypertext markup language",
    hint: "It starts with 'Hyper'." },
  { question: "What does CSS stand for?",
    answer: "cascading style sheets",
    hint: "The first word describes how styles flow down." },
  { question: "Which HTML tag creates the largest heading?",
    answer: "h1",
    hint: "Type just the tag name without brackets, e.g. p." },
  { question: "Which CSS property changes the colour of text?",
    answer: "color",
    hint: "Note the American spelling." },
  { question: "Which keyword declares a block-scoped variable that can be reassigned?",
    answer: "let",
    hint: "It is not var or const." },
  { question: "Which array method adds an element to the END of an array?",
    answer: "push",
    hint: "Its opposite is pop." },
  { question: "Which symbol is used before an ID name in a CSS selector?",
    answer: "#",
    hint: "It is also called hash." }
];

// 2. Function that holds all quiz logic
function runQuiz() {
  let score = 0;                                   // 3. score starts at 0
  const total = quizQuestions.length;

  // 4. Loop through each question
  for (let i = 0; i < total; i++) {
    // 5. Ask the question
    const userInput = prompt(
      "Question " + (i + 1) + " of " + total + ":\n\n" + quizQuestions[i].question
    );

    // If the user presses Cancel, stop the quiz
    if (userInput === null) {
      alert("Quiz cancelled. Your score so far: " + score + " / " + total);
      return;
    }

    // 6. Normalise both strings so the comparison is fair
    const cleanedAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7. Check the answer and 8. give immediate feedback
    if (cleanedAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer +
            "\nHint: " + quizQuestions[i].hint);
    }
  }

  // 9. Final score with a score-based message
  let message;
  if (score === total)            message = "Perfect score! Excellent work!";
  else if (score >= total * 0.6)  message = "Good job! Keep practising.";
  else                            message = "Keep learning, you'll get better!";

  alert("Quiz finished!\nYour score: " + score + " / " + total + "\n" + message);
  console.log("Final score: " + score + " / " + total);

  // Bonus: restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// 10. Start the quiz
runQuiz();
