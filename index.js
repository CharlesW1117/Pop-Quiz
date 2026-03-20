const username = prompt("What's your name?");
alert(`Hello, ${username}! Let's do a quick math quiz.`);

let score = 0;

const q1Answer = Number(
  prompt(`What is 1 + 2?
    [1] 2
    [2] 3
    [3] 4`),
);
if (Number.isNaN(q1Answer)) {
  alert("You must enter a number.");
} else if (q1Answer === 2) {
  score++;
  alert("Correct!");
} else {
  alert("Incorrect. The correct answer was 3.");
}

const q2Answer = Number(
  prompt(`What is 5 - 1?
[1] 3
[2] 4
[3] 5`),
);
if (Number.isNaN(q2Answer)) {
  alert("You must enter a number.");
} else if (q2Answer === 2) {
  score++;
  alert("Correct!");
} else {
  alert("Incorrect. The correct answer was 4.");
}

const q3Answer = Number(
  prompt(`What is 2 + 3?
[1] 5
[2] 6
[3] 7`),
);
if (Number.isNaN(q3Answer)) {
  alert("You must enter a number.");
} else if (q3Answer === 1) {
  score++;
  alert("Correct!");
} else {
  alert("Incorrect. The correct answer was 5.");
}

if (score === 0) {
  alert("You got 0 out of 3. Better luck next time!");
} else if (score === 1) {
  alert("You got 1 out of 3. Not bad — keep practicing!");
} else if (score === 2) {
  alert("You got 2 out of 3. Great effort!");
} else if (score === 3) {
  alert("Perfect score! You got all questions right!");
}
