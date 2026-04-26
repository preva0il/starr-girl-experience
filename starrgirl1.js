// Ayra Starr Fan Quiz JavaScript

// Quiz data
const quizData = [
    {
        question: "What's your favorite type of music that gets you moving?",
        options: [
            { text: "Pop with catchy beats", points: 3 },
            { text: "Afrobeats and dancehall", points: 5 },
            { text: "R&B and soulful tunes", points: 4 },
            { text: "Anything with good rhythm", points: 2 }
        ]
    },
    {
        question: "How would you describe your personal style?",
        options: [
            { text: "Bold and colorful", points: 5 },
            { text: "Elegant and classy", points: 4 },
            { text: "Casual and comfortable", points: 2 },
            { text: "Trendy and fashionable", points: 3 }
        ]
    },
    {
        question: "When you want to express yourself, you...",
        options: [
            { text: "Dance like nobody's watching", points: 5 },
            { text: "Sing along loudly", points: 4 },
            { text: "Share it on social media", points: 3 },
            { text: "Keep it to yourself", points: 1 }
        ]
    },
    {
        question: "What's your go-to vibe for a perfect day?",
        options: [
            { text: "Energetic and adventurous", points: 4 },
            { text: "Chill and relaxed", points: 2 },
            { text: "Creative and inspired", points: 5 },
            { text: "Social and fun", points: 3 }
        ]
    },
    {
        question: "How dedicated are you to your favorite artists?",
        options: [
            { text: "I know all their songs by heart", points: 5 },
            { text: "I follow them on all platforms", points: 4 },
            { text: "I listen when I hear them", points: 3 },
            { text: "I enjoy their music sometimes", points: 2 }
        ]
    }
];

const fanTypes = {
    level1: {
        name: "Casual Fan",
        description: "You enjoy Ayra Starr's music and appreciate her vibe! Keep listening and you'll level up your Starr energy.",
        energy: 33
    },
    level2: {
        name: "Super Fan",
        description: "You're really feeling that Starr energy! You know her style and love her music. You're on your way to becoming a true Starr Girl!",
        energy: 66
    },
    level3: {
        name: "Ultimate Starr Girl",
        description: "Wow! You're a true Starr Girl with maximum energy! You embody Ayra's spirit and shine bright like a star. Keep that energy flowing!",
        energy: 100
    }
};

// Game state
let currentQuestionIndex = 0;
let totalPoints = 0;
let userName = "";

// DOM elements
const landingPage = document.getElementById('landingPage');
const quizPage = document.getElementById('quizPage');
const resultsPage = document.getElementById('resultsPage');
const userNameInput = document.getElementById('userName');
const startQuizBtn = document.getElementById('startQuizBtn');
const displayName = document.getElementById('displayName');
const currentLevel = document.getElementById('currentLevel');
const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const resultMessage = document.getElementById('resultMessage');
const fanCard = document.getElementById('fanCard');
const fanType = document.getElementById('fanType');
const fanDescription = document.getElementById('fanDescription');
const energyFill = document.getElementById('energyFill');
const energyPercent = document.getElementById('energyPercent');
const restartBtn = document.getElementById('restartBtn');

// Initialize the quiz
function init() {
    startQuizBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', restartQuiz);
}

// Start the quiz
function startQuiz() {
    userName = userNameInput.value.trim();
    if (!userName) {
        alert("Please enter your name to start the quiz!");
        return;
    }

    // Switch to quiz page
    landingPage.classList.remove('active');
    quizPage.classList.add('active');

    // Display user name
    displayName.textContent = `Hello, ${userName}!`;

    // Reset quiz state
    currentQuestionIndex = 0;
    totalPoints = 0;

    // Load first question
    loadQuestion();
}

// Load a question
function loadQuestion() {
    const question = quizData[currentQuestionIndex];
    questionText.textContent = question.question;
    questionNumber.textContent = currentQuestionIndex + 1;

    // Update level display
    updateLevel();

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Add options
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option.text;
        optionBtn.addEventListener('click', () => selectOption(option.points));
        optionsContainer.appendChild(optionBtn);
    });
}

// Update level display
function updateLevel() {
    let level = 1;
    if (totalPoints >= 6) level = 2;
    if (totalPoints >= 11) level = 3;

    const levelNames = ["Basic Card", "Starr Card", "Starr Girl Card"];
    currentLevel.textContent = `Level ${level}: ${levelNames[level - 1]}`;
}

// Handle option selection
function selectOption(points) {
    totalPoints += points;
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    // Switch to results page
    quizPage.classList.remove('active');
    resultsPage.classList.add('active');

    // Determine fan type
    let fanTypeData;
    if (totalPoints <= 5) {
        fanTypeData = fanTypes.level1;
        fanCard.className = 'fan-card level-1';
    } else if (totalPoints <= 10) {
        fanTypeData = fanTypes.level2;
        fanCard.className = 'fan-card level-2';
    } else {
        fanTypeData = fanTypes.level3;
        fanCard.className = 'fan-card level-3';
    }

    // Display results
    resultMessage.textContent = `Congratulations, ${userName}! You've completed the quiz with ${totalPoints} points.`;
    fanType.textContent = fanTypeData.name;
    fanDescription.textContent = fanTypeData.description;
    energyPercent.textContent = `${fanTypeData.energy}%`;

    // Animate energy bar
    setTimeout(() => {
        energyFill.style.width = `${fanTypeData.energy}%`;
    }, 500);
}

// Restart quiz
function restartQuiz() {
    // Reset state
    currentQuestionIndex = 0;
    totalPoints = 0;
    userNameInput.value = '';
    energyFill.style.width = '0%';

    // Switch to landing page
    resultsPage.classList.remove('active');
    landingPage.classList.add('active');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);