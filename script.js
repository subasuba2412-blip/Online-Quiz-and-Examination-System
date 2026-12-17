const quizData = {
    "Programming": [
        {
            question: "Which language is used for web development?",
            options: ["Python", "HTML", "C", "Java"],
            answer: "HTML"
        },
        {
            question: "Which symbol is used for comments in JavaScript?",
            options: ["//", "#", "<!--", "**"],
            answer: "//"
        },
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: ["var", "int", "string", "define"],
            answer: "var"
        }
    ],

    "Web Development": [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Markup Language",
                "Home Text Markup Language"
            ],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which CSS property changes text color?",
            options: ["font-style", "color", "background", "text-size"],
            answer: "color"
        },
        {
            question: "Which language adds interactivity to websites?",
            options: ["HTML", "CSS", "JavaScript", "SQL"],
            answer: "JavaScript"
        }
    ],

    "Cyber Security": [
        {
            question: "What is phishing?",
            options: [
                "A type of cyber attack",
                "A programming language",
                "A web browser",
                "An operating system"
            ],
            answer: "A type of cyber attack"
        },
        {
            question: "What makes a password strong?",
            options: [
                "Only numbers",
                "Your name",
                "Letters, numbers and symbols",
                "Your birth year"
            ],
            answer: "Letters, numbers and symbols"
        },
        {
            question: "What does HTTPS provide?",
            options: [
                "Secure communication",
                "Free internet",
                "Faster typing",
                "File compression"
            ],
            answer: "Secure communication"
        }
    ]
};

let currentQuestions = [];
let currentQuestion = 0;
let score = 0;

function showQuizzes() {
    document.getElementById("quizArea").scrollIntoView({
        behavior: "smooth"
    });
}

function startQuiz(category) {
    currentQuestions = quizData[category];
    currentQuestion = 0;
    score = 0;

    document.getElementById("quizArea").style.display = "block";
    document.getElementById("resultContainer").style.display = "none";
    document.getElementById("quizTitle").textContent = category + " Quiz";

    showQuestion();
    showQuizzes();
}

function showQuestion() {
    const question = currentQuestions[currentQuestion];

    let html = `
        <h3>Question ${currentQuestion + 1} of ${currentQuestions.length}</h3>
        <h2>${question.question}</h2>
        <div class="options">
    `;

    question.options.forEach(option => {
        html += `
            <button class="option-btn" onclick="checkAnswer('${option.replace(/'/g, "\\'")}')">
                ${option}
            </button>
        `;
    });

    html += `</div>`;

    html += `
        <p>Score: ${score}</p>
    `;

    document.getElementById("questionContainer").innerHTML = html;
}

function checkAnswer(selectedOption) {
    const correctAnswer = currentQuestions[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("questionContainer").innerHTML = "";

    document.getElementById("resultContainer").style.display = "block";

    document.getElementById("resultContainer").innerHTML = `
        <h2>Quiz Completed!</h2>
        <h3>Your Score: ${score} / ${currentQuestions.length}</h3>
        <p>${score === currentQuestions.length
            ? "Excellent! Perfect Score!"
            : "Good try! Keep practicing!"}</p>
        <button onclick="location.reload()">Back to Home</button>
    `;
}