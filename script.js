

// FLASHCARD DATA
let cards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It is used to create web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

let currentIndex = 0;
let viewedCards = new Set();
let isAnswerVisible = false;
let editingIndex = null;

// HTML ELEMENTS
const cardContent = document.getElementById("cardContent");
const cardAnswer = document.getElementById("cardAnswer");
const cardNumber = document.getElementById("cardNumber");
const cardLabel = document.getElementById("cardLabel");

const totalCards = document.getElementById("totalCards");
const studiedCards = document.getElementById("studiedCards");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

const showAnswerBtn = document.getElementById("showAnswer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const cancelBtn = document.getElementById("cancelBtn");
const deleteBtn = document.getElementById("deleteBtn");

const searchInput = document.getElementById("searchInput");

// SAVE DATA
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

// DISPLAY CARD
function displayCard() {

    if (cards.length === 0) {
        cardLabel.textContent = "NO CARDS";
        cardContent.textContent = "No flashcards available.";
        cardAnswer.textContent = "";
        cardNumber.textContent = "0 / 0";

        cardAnswer.classList.add("hidden");
        showAnswerBtn.disabled = true;
        updateDashboard();
        return;
    }

    currentIndex = (currentIndex + cards.length) % cards.length;

    cardLabel.textContent = "QUESTION";
    cardContent.textContent = cards[currentIndex].question;
    cardAnswer.textContent = cards[currentIndex].answer;
    cardNumber.textContent =
        `${currentIndex + 1} / ${cards.length}`;

    cardAnswer.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";
    showAnswerBtn.disabled = false;

    isAnswerVisible = false;

    updateDashboard();
}

// SHOW ANSWER
showAnswerBtn.addEventListener("click", function () {

    if (cards.length === 0) return;

    isAnswerVisible = !isAnswerVisible;

    cardAnswer.classList.toggle("hidden", !isAnswerVisible);

    showAnswerBtn.textContent =
        isAnswerVisible ? "Hide Answer" : "Show Answer";

    if (isAnswerVisible) {
        viewedCards.add(cards[currentIndex].question);
        updateDashboard();
    }
});

// NEXT CARD
nextBtn.addEventListener("click", function () {

    if (cards.length === 0) return;

    currentIndex++;
    displayCard();
});

// PREVIOUS CARD
prevBtn.addEventListener("click", function () {

    if (cards.length === 0) return;

    currentIndex--;
    displayCard();
});

// SHUFFLE CARDS
shuffleBtn.addEventListener("click", function () {

    if (cards.length < 2) return;

    for (let i = cards.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    currentIndex = 0;
    displayCard();
});

// UPDATE DASHBOARD
function updateDashboard() {

    totalCards.textContent = cards.length;
    studiedCards.textContent = viewedCards.size;

    let percentage = cards.length === 0
        ? 0
        : Math.round((viewedCards.size / cards.length) * 100);

    progressPercent.textContent = percentage + "%";
    progressBar.style.width = percentage + "%";
}

// ADD NEW CARD
addBtn.addEventListener("click", function () {

    let question = questionInput.value.trim();
    let answer = answerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    cards.push({
        question: question,
        answer: answer
    });

    saveCards();

    questionInput.value = "";
    answerInput.value = "";

    currentIndex = cards.length - 1;
    editingIndex = null;

    displayCard();

    alert("New flashcard added successfully!");
});

// EDIT CURRENT CARD
editBtn.addEventListener("click", function () {

    if (cards.length === 0) return;

    questionInput.value = cards[currentIndex].question;
    answerInput.value = cards[currentIndex].answer;

    editingIndex = currentIndex;

    addBtn.textContent = "Save Changes";
});

// SAVE EDITED CARD
addBtn.addEventListener("click", function () {

    if (editingIndex === null) return;

    let question = questionInput.value.trim();
    let answer = answerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    cards[editingIndex] = {
        question: question,
        answer: answer
    };

    saveCards();

    questionInput.value = "";
    answerInput.value = "";

    editingIndex = null;
    addBtn.textContent = "Add Card";

    displayCard();

    alert("Flashcard updated successfully!");
});

// CANCEL EDIT
cancelBtn.addEventListener("click", function () {

    questionInput.value = "";
    answerInput.value = "";

    editingIndex = null;
    addBtn.textContent = "Add Card";
});

// DELETE CARD
deleteBtn.addEventListener("click", function () {

    if (cards.length === 0) return;

    let confirmDelete = confirm(
        "Are you sure you want to delete this card?"
    );

    if (confirmDelete) {

        cards.splice(currentIndex, 1);

        viewedCards.clear();
        currentIndex = 0;

        saveCards();
        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// SEARCH CARDS
searchInput.addEventListener("input", function () {

    let searchText = searchInput.value.toLowerCase();

    let foundIndex = cards.findIndex(card =>
        card.question.toLowerCase().includes(searchText)
    );

    if (foundIndex !== -1) {
        currentIndex = foundIndex;
        displayCard();
    }
});

// KEYBOARD SHORTCUTS
document.addEventListener("keydown", function (event) {

    if (event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA") {
        return;
    }

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.code === "Space") {
        event.preventDefault();
        showAnswerBtn.click();
    }
});

// INITIAL DISPLAY
displayCard();
