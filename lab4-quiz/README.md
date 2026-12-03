# Web Dev I - Lab 4: JavaScript Console Quiz Game

A quiz game that runs entirely in the browser console (no HTML or DOM needed).

## How to run
1. Open any browser and press `F12` to open DevTools.
2. Go to the **Console** tab.
3. Copy everything from `quiz.js`, paste it into the console and press Enter.
   (If Chrome blocks pasting, type `allow pasting` first and press Enter.)
4. Answer each prompt. You get an alert after every answer and the final score at the end.

## Concepts used
- Array of objects (`quizQuestions`) with `question`, `answer` and `hint`
- Function `runQuiz()`
- `for` loop over the questions
- `prompt()` for input and `alert()` for feedback
- `toLowerCase()` and `trim()` to normalise answers
- `if / else` to check answers and update `score`
- Final score out of total

## Extras
- 7 questions (minimum required is 5)
- Hints on wrong answers
- Cancel handling (stops safely)
- Score-based message
- Play-again option using `confirm()`
