let targetNumber = "";
let startTime;
let bestScore = localStorage.getItem('bestScore') || Infinity;
let gameStarted = false;

const display = document.getElementById('captcha-display');
const input = document.getElementById('user-input');
const timerDisplay = document.getElementById('timer');
const bestDisplay = document.getElementById('best-score');
const startBtn = document.getElementById('start-btn');
const historyContainer = document.getElementById('last-attempt');

if (bestScore !== Infinity) {
    bestDisplay.innerText = bestScore;
}

function prepareGame() {
    gameStarted = false;
    display.innerText = "Нажми 'N'";
    display.style.color = "#ff4757";
    input.value = "";
    input.disabled = true;
    input.style.border = "none";
}

function generateCaptcha() {
    gameStarted = true;
    // Генерируем 5 случайных цифр
    targetNumber = Math.floor(10000 + Math.random() * 90000).toString();
    display.innerText = targetNumber;
    display.style.color = "#eccc68";
    input.disabled = false;
    input.value = "";
    input.style.border = "2px solid #3498db";
    
    // Автофокус на поле ввода
    setTimeout(() => {
        input.focus();
        startTime = Date.now();
    }, 10);
}

// Запуск игры на N (или Т русская)
window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if ((key === 'n' || key === 'т') && !gameStarted) {
        e.preventDefault();
        if (historyContainer) historyContainer.innerHTML = "";
        generateCaptcha();
    }
});

// Логика ввода
input.addEventListener('keydown', (e) => {
    if (e.code === 'Space') e.preventDefault(); // Блок пробела

    if (e.key === 'Enter' && gameStarted) {
        const userValue = input.value;
        const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2);
        
        if (userValue === targetNumber) {
            // --- УСПЕХ ---
            timerDisplay.innerText = timeTaken;
            if (parseFloat(timeTaken) < parseFloat(bestScore)) {
                bestScore = timeTaken;
                bestDisplay.innerText = bestScore;
                localStorage.setItem('bestScore', bestScore);
            }
            if (historyContainer) {
                historyContainer.innerHTML = `
                    <p style="color: #2ed573; font-weight: bold; margin: 0;">Верно!</p>
                    <p style="color: #ced6e0; margin: 0;">Код: ${targetNumber} | Время: ${timeTaken}с.</p>
                `;
            }
            prepareGame(); // После успеха ждем нажатия N
        } else {
            // --- ОШИБКА ---
            if (historyContainer) {
                historyContainer.innerHTML = `
                    <p style="color: #ff4757; font-weight: bold; margin: 0;">Ошибка! (${timeTaken}с.)</p>
                    <p style="color: #ced6e0; margin: 0;">Было: <b>${targetNumber}</b> | Твой ввод: ${userValue || "пусто"}</p>
                `;
            }
            
            // Подсветка ошибки и мгновенная генерация нового кода
            input.style.outline = "2px solid red";
            setTimeout(() => input.style.outline = "none", 200);
            
            generateCaptcha(); // СРАЗУ НОВЫЕ ЦИФРЫ
        }
    }
});

// Только цифры
input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
});

startBtn.addEventListener('click', () => {
    if (historyContainer) historyContainer.innerHTML = "";
    prepareGame();
    startBtn.blur();
});

prepareGame();