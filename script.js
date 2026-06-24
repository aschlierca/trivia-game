// Phase 3: Question Data

const questions = [
    {
        text: "Who invented the World Wide Web?",
        answers: [
            "Tim Berners-Lee",
            "Bill Gates",
            "Linus Torvalds",
            "Ada Lovelace",
        ],
        correct: 0,
    },
    {
        text: "What does HTML stand for?",
        answers: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Home Tool Markup Language",
            "Hyper Transfer Main Language",
        ],
        correct: 0,
    },
    {
        text: "Which language is used to style web pages?",
        answers: ["Python", "CSS", "Java", "SQL"],
        correct: 1,
    },
    {
        text: "Which JavaScript method selects an element by its ID?",
        answers: [
            "getElementById",
            "getElementsByClassName",
            "querySelectorAll",
            "createElement",
        ],
        correct: 0,
    },
    {
        text: "Which method attaches an event listener?",
        answers: [
            "appendChild",
            "textContent",
            "addEventListener",
            "classList",
        ],
        correct: 2,
    },
];

// State variables that track the game.
let currentIndex = 0;
let score = 0;

// Phase 1: Connect to the DOM

const gameTitle = document.getElementById("game-title");
const scoreDisplay = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionCard = document.getElementById("question-card");
const answerList = document.getElementById("answer-list");
const nextBtn = document.getElementById("next-btn");
const endScreen = document.getElementById("end-screen");

const answerBtnsCollection = document.getElementsByClassName("answer-btn");

const answerBtnsNodeList = document.querySelectorAll(".answer-btn");

// Log all selections to the console.
console.log("Game title:", gameTitle);
console.log("Score display:", scoreDisplay);
console.log("Question number:", questionNumber);
console.log("Question text:", questionText);
console.log("Question card:", questionCard);
console.log("Answer list:", answerList);
console.log("Next button:", nextBtn);
console.log("End screen:", endScreen);
console.log("HTMLCollection:", answerBtnsCollection);
console.log("NodeList:", answerBtnsNodeList);

// Convert the NodeList into real arrays.
const btnsArray = Array.from(answerBtnsNodeList);
const btnsArray2 = [...answerBtnsNodeList];

console.log("Array.from result:", btnsArray);
console.log("Spread result:", btnsArray2);
console.log("Is btnsArray an array?", Array.isArray(btnsArray));

// getElementsByClassName returns an HTMLCollection.
// querySelectorAll returns a NodeList.
// To use .map() on either, convert with Array.from() or spread syntax.

// Phase 2: Read and Modify the Page

gameTitle.textContent = "⚡ Quick Fire Trivia";

console.log("First question:", questionText.textContent);

questionNumber.textContent = questionNumber.textContent.toUpperCase();

const firstBtn = answerBtnsNodeList[0];
const firstLi = firstBtn.parentElement;

console.log("The first button:", firstBtn);
console.log("Its parent <li>:", firstLi);
console.log("The <ul> that holds all buttons:", firstLi.parentElement);

questionCard.classList.add("answered");
questionCard.classList.remove("answered");

// Phase 3: Load Question

function loadQuestion(index) {
    // Get the current question from the questions array.
    const currentQuestion = questions[index];

    // Update the question number.
    questionNumber.textContent = `Question ${index + 1} of ${questions.length}`;

    // Update the question text.
    questionText.textContent = currentQuestion.text;

    // Convert the NodeList into an array.
    const answerButtons = Array.from(answerBtnsNodeList);

    // Update and reset each answer button.
    answerButtons.forEach((button, answerIndex) => {
        button.textContent = currentQuestion.answers[answerIndex];
        button.className = "answer-btn";
    });

    // Hide the Next Question button.
    nextBtn.classList.add("hidden");

    // Remove the answered class from the question card.
    questionCard.classList.remove("answered");
}

// Load the first question when the page opens.
loadQuestion(0);

// Phase 4: Make It Interactive

answerList.addEventListener("click", (event) => {
    console.log("event.target:", event.target);
    console.log("event.currentTarget:", event.currentTarget);

    // Ignore clicks that are not directly on a button.
    if (event.target.tagName !== "BUTTON") {
        return;
    }

    // Store the clicked button and find its index.
    const clickedButton = event.target;
    const answerButtons = Array.from(answerBtnsNodeList);
    const selectedIndex = answerButtons.indexOf(clickedButton);

    // Get the correct answer index for the current question.
    const correctIndex = questions[currentIndex].correct;

    // Check whether the selected answer is correct.
    if (selectedIndex === correctIndex) {
        clickedButton.classList.add("correct");

        score += 1;
        scoreDisplay.textContent = score;
    } else {
        clickedButton.classList.add("wrong");
        answerButtons[correctIndex].classList.add("correct");
    }

    // Disable all answer buttons.
    answerButtons.forEach((button) => {
        button.classList.add("disabled");
    });

    // Update the card and reveal the Next Question button.
    questionCard.classList.add("answered");
    nextBtn.classList.remove("hidden");
});

// Why does clicking a button inside #answer-list trigger this listener?
// Answer: The click event bubbles from the button up to #answer-list.
//
// What is the difference between event.target and event.currentTarget here?
// event.target → the exact button that the player clicked
// event.currentTarget → #answer-list, where the listener is attached

// Phase 5: Move to the Next Question

nextBtn.addEventListener("click", () => {
    // Move to the next question index.
    currentIndex += 1;

    // Load another question if one remains.
    if (currentIndex < questions.length) {
        loadQuestion(currentIndex);
    } else {
        // Otherwise, display the final results.
        showEndScreen();
    }
});

function showEndScreen() {
    // Hide the question card.
    questionCard.classList.add("hidden");

    // Reveal the end screen.
    endScreen.classList.remove("hidden");

    // Create the final score heading.
    const scoreHeading = document.createElement("h2");
    scoreHeading.textContent = `You scored ${score} out of ${questions.length}`;

    // Create the encouragement message.
    const message = document.createElement("p");

    if (score === questions.length) {
        message.textContent = "Perfect score! Excellent work!";
    } else if (score >= 3) {
        message.textContent = "Great job! You passed the trivia challenge.";
    } else {
        message.textContent = "Good effort! Try again and improve your score.";
    }

    // Create the Play Again button.
    const restartButton = document.createElement("button");
    restartButton.id = "restart-btn";
    restartButton.textContent = "Play Again";

    // Append the new elements to the end screen.
    endScreen.appendChild(scoreHeading);
    endScreen.appendChild(message);
    endScreen.appendChild(restartButton);
}

// Phase 6: Restart

endScreen.addEventListener("click", (event) => {
    // Ignore clicks that are not on the Play Again button.
    if (event.target.id !== "restart-btn") {
        return;
    }

    // Reset the game state.
    score = 0;
    currentIndex = 0;
    scoreDisplay.textContent = score;

    // Remove everything created inside the end screen.
    endScreen.innerHTML = "";
    endScreen.classList.add("hidden");

    // Show the question card again.
    questionCard.classList.remove("hidden");

    // Load the first question.
    loadQuestion(currentIndex);
});
