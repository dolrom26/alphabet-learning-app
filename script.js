// Alphabet data with MUCH cuter emojis!
const alphabetData = [
    { letter: 'A', emoji: '🍎', word: 'Apple', sound: 'æ' },
    { letter: 'B', emoji: '🐰', word: 'Bunny', sound: 'b' },
    { letter: 'C', emoji: '🐱', word: 'Cute Cat', sound: 'k' },
    { letter: 'D', emoji: '🦆', word: 'Duckling', sound: 'd' },
    { letter: 'E', emoji: '🥚', word: 'Egg', sound: 'e' },
    { letter: 'F', emoji: '🦊', word: 'Fox', sound: 'f' },
    { letter: 'G', emoji: '🦒', word: 'Giraffe', sound: 'g' },
    { letter: 'H', emoji: '🐹', word: 'Hamster', sound: 'h' },
    { letter: 'I', emoji: '🍦', word: 'Ice Cream', sound: 'i' },
    { letter: 'J', emoji: '🪼', word: 'Jellyfish', sound: 'j' },
    { letter: 'K', emoji: '🦘', word: 'Kangaroo', sound: 'k' },
    { letter: 'L', emoji: '🦁', word: 'Lion', sound: 'l' },
    { letter: 'M', emoji: '🐵', word: 'Monkey', sound: 'm' },
    { letter: 'N', emoji: '🦆', word: 'Nesting', sound: 'n' },
    { letter: 'O', emoji: '🧡', word: 'Orange', sound: 'ɒ' },
    { letter: 'P', emoji: '🐧', word: 'Penguin', sound: 'p' },
    { letter: 'Q', emoji: '👑', word: 'Queen', sound: 'kw' },
    { letter: 'R', emoji: '🚀', word: 'Rocket', sound: 'r' },
    { letter: 'S', emoji: '⭐', word: 'Shiny Star', sound: 's' },
    { letter: 'T', emoji: '🐯', word: 'Tiger', sound: 't' },
    { letter: 'U', emoji: '☂️', word: 'Umbrella', sound: 'ʌ' },
    { letter: 'V', emoji: '🦋', word: 'Butterfly', sound: 'v' },
    { letter: 'W', emoji: '🐋', word: 'Whale', sound: 'w' },
    { letter: 'X', emoji: '❌', word: 'X-ray', sound: 'z' },
    { letter: 'Y', emoji: '🧶', word: 'Yarn', sound: 'j' },
    { letter: 'Z', emoji: '🦓', word: 'Zebra', sound: 'z' }
];

let currentLetterIndex = 0;
let quizScore = 0;
let totalQuizzes = 0;
let isDrawing = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createAlphabetCards();
    setupTabs();
    setupQuiz();
    setupTracing();
});

// Create Alphabet Cards
function createAlphabetCards() {
    const grid = document.getElementById('alphabetGrid');
    grid.innerHTML = '';

    alphabetData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'alphabet-card';
        card.innerHTML = `
            <div class="card-letter">${item.letter}</div>
            <div class="card-emoji">${item.emoji}</div>
            <div class="card-word">${item.word}</div>
            <div class="card-sound">(${item.sound})</div>
        `;
        card.addEventListener('click', () => playCardAnimation(card));
        card.addEventListener('click', () => speakLetter(item));
        card.addEventListener('click', () => playLetterSound(item.letter));
        grid.appendChild(card);
    });
}

// Play card animation
function playCardAnimation(card) {
    card.classList.add('active');
    setTimeout(() => card.classList.remove('active'), 600);
}

// Text-to-Speech for letters
function speakLetter(item) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(`${item.letter}. ${item.word}.`);
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        window.speechSynthesis.speak(utterance);
    }
}

// Play letter sound using Web Audio API
function playLetterSound(letter) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Define frequency for each letter (musical notes)
    const frequencies = {
        'A': 440,   // A4
        'B': 494,   // B4
        'C': 262,   // C4
        'D': 294,   // D4
        'E': 330,   // E4
        'F': 349,   // F4
        'G': 392,   // G4
        'H': 440,   // A4
        'I': 494,   // B4
        'J': 523,   // C5
        'K': 587,   // D5
        'L': 659,   // E5
        'M': 740,   // F#5
        'N': 830,   // G#5
        'O': 440,   // A4
        'P': 494,   // B4
        'Q': 523,   // C5
        'R': 587,   // D5
        'S': 659,   // E5
        'T': 740,   // F#5
        'U': 830,   // G#5
        'V': 440,   // A4
        'W': 494,   // B4
        'X': 523,   // C5
        'Y': 587,   // D5
        'Z': 659    // E5
    };

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequencies[letter] || 440;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.4);
}

// Tab Navigation
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
}

// Quiz Game Setup
function setupQuiz() {
    let currentQuizIndex = 0;
    const quizEmoji = document.getElementById('quizEmoji');
    const quizOptions = document.getElementById('quizOptions');
    const nextBtn = document.getElementById('nextQuizBtn');

    function displayQuiz() {
        const item = alphabetData[currentQuizIndex];
        quizEmoji.textContent = item.emoji;
        quizEmoji.style.animation = 'none';
        setTimeout(() => {
            quizEmoji.style.animation = 'emojiPop 1s ease-in-out infinite';
        }, 10);

        // Generate options
        const options = [item.letter];
        while (options.length < 4) {
            const random = alphabetData[Math.floor(Math.random() * alphabetData.length)].letter;
            if (!options.includes(random)) options.push(random);
        }
        const shuffled = options.sort(() => Math.random() - 0.5);

        quizOptions.innerHTML = '';
        shuffled.forEach(letter => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = letter;
            btn.addEventListener('click', () => checkAnswer(letter, item.letter, btn));
            quizOptions.appendChild(btn);
        });

        updateQuizScore();
    }

    function checkAnswer(selected, correct, btn) {
        const allOptions = document.querySelectorAll('.quiz-option');
        allOptions.forEach(option => option.style.pointerEvents = 'none');

        if (selected === correct) {
            btn.classList.add('correct');
            quizScore++;
            playCorrectSound();
        } else {
            btn.classList.add('incorrect');
            const correctBtn = Array.from(allOptions).find(option => option.textContent === correct);
            correctBtn.classList.add('correct');
        }

        totalQuizzes++;
        updateQuizScore();
    }

    function updateQuizScore() {
        document.getElementById('quizScore').textContent = `Score: ${quizScore}/${totalQuizzes}`;
    }

    nextBtn.addEventListener('click', () => {
        currentQuizIndex = (currentQuizIndex + 1) % alphabetData.length;
        displayQuiz();
    });

    displayQuiz();
}

// Tracing Setup
function setupTracing() {
    const canvas = document.getElementById('traceCanvas');
    const ctx = canvas.getContext('2d');
    const clearBtn = document.getElementById('clearCanvasBtn');
    const nextLetterBtn = document.getElementById('nextLetterBtn');
    const letterDisplay = document.getElementById('letterDisplay');

    currentLetterIndex = 0;

    function updateLetter() {
        letterDisplay.textContent = alphabetData[currentLetterIndex].letter;
    }

    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Drawing functionality
    canvas.addEventListener('mousedown', (e) => {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#00D9FF';
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
    });

    canvas.addEventListener('mouseup', () => {
        isDrawing = false;
    });

    canvas.addEventListener('mouseleave', () => {
        isDrawing = false;
    });

    // Touch support for mobile
    canvas.addEventListener('touchstart', (e) => {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        ctx.beginPath();
        ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
    });

    canvas.addEventListener('touchmove', (e) => {
        if (!isDrawing) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#00D9FF';
        ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
        ctx.stroke();
    });

    canvas.addEventListener('touchend', () => {
        isDrawing = false;
    });

    clearBtn.addEventListener('click', clearCanvas);

    nextLetterBtn.addEventListener('click', () => {
        currentLetterIndex = (currentLetterIndex + 1) % alphabetData.length;
        updateLetter();
        clearCanvas();
    });

    updateLetter();
}

// Play correct answer sound
function playCorrectSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}
