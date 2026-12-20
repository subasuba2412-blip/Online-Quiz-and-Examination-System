console.log("QUIZ JS LOADED");
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

const quizTitle = document.getElementById("quiz-title");
const questionCount = document.getElementById("question-count");
const quizContent = document.getElementById("quiz-content");
const nextBtn = document.getElementById("next-btn");

let questions = [];
let currentQuestion = 0;
let score = 0;

async function loadQuestions() {
    console.log("LOAD QUESTIONS STARTED");
    try {
        if (!category) {
            throw new Error("Please select a quiz category.");
        }

        quizTitle.textContent = category + " Quiz";

        
        
        const response = await fetch(
        `https://online-quiz-and-examination-system-244p.onrender.com/api/questions/${encodeURIComponent(category)}`
        );



        if (!response.ok) {
            throw new Error("Unable to fetch questions.");
        }

        const data = await response.json();
        console.log("API DATA:", data);

        questions = data.questions.sort(() => Math.random() - 0.5);

        if (questions.length === 0) {
            throw new Error("No questions found.");
        }

        showQuestion();

    } catch (error) {
        questionCount.textContent = error.message;
        console.error(error);
    }
}

function showQuestion() {
    const q = questions[currentQuestion];

    questionCount.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    quizContent.innerHTML = `
        <h2>${q.question}</h2>
        <div id="options"></div>
    `;

    const optionsDiv = document.getElementById("options");
    const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);

    shuffledOptions.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "quiz-option";

        button.onclick = () => checkAnswer(button, option, q.answer, q.explanation);

        optionsDiv.appendChild(button);
    });

    nextBtn.style.display = "none";
}

function checkAnswer(button, selected, correct, explanation) {
    const allOptions = document.querySelectorAll(".quiz-option");

    allOptions.forEach(option => {
        option.disabled = true;

        if (option.textContent === correct) {
            option.style.background = "#16a34a";
        }
    });

    if (selected === correct) {
        score++;
        button.textContent += " ✓";
    } else {
        button.style.background = "#dc2626";
    }

    const explanationDiv = document.createElement("div");
    explanationDiv.className = "explanation-box";
    explanationDiv.innerHTML = `
        <h3>💡 Explanation</h3>
        <p>${explanation || "No explanation available."}</p>
    `;

    quizContent.appendChild(explanationDiv);

    nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};


function showResult() {
    const total = questions.length;
    const wrong = total - score;
    const percentage = Math.round((score / total) * 100);

    questionCount.textContent = "Quiz Completed!";

    quizContent.innerHTML = `
        <div class="result-box">
            <h2>🎉 Quiz Completed!</h2>

            <h1>${percentage}%</h1>
            <p>Your Performance</p>

            <div class="result-details">
                <div>
                    <h3>${total}</h3>
                    <p>Total Questions</p>
                </div>

                <div>
                    <h3>${score}</h3>
                    <p>Correct Answers</p>
                </div>

                <div>
                    <h3>${wrong}</h3>
                    <p>Wrong Answers</p>
                </div>
            </div>

            <p>Great effort! Keep practicing.</p>

            <button onclick="location.href='dashboard.html'">
                Back to Dashboard
            </button>
        </div>
    `;

    nextBtn.style.display = "none";
}

loadQuestions();
