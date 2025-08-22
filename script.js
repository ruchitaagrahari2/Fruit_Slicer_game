
        const fruits = [
            { color: "#ff5252", emoji: "🍎" },
            { color: "#ffeb3b", emoji: "🍌" },
            { color: "#4caf50", emoji: "🥝" },
            { color: "#ff9800", emoji: "🍊" },
            { color: "#e040fb", emoji: "🍇" },
            { color: "#ffb300", emoji: "🍍" }
        ];

        const gameArea = document.getElementById('gameArea');
        const scoreDisplay = document.getElementById('score');
        const gameOverDiv = document.getElementById('gameOver');
        const finalScore = document.getElementById('finalScore');
        const restartBtn = document.getElementById('restartBtn');

        let score = 0;
        let lives = 3;
        let gameRunning = true;
        let fruitInterval;
        let gravity = 2;

        function randomX() {
            return Math.random() * (window.innerWidth - 60);
        }

        function randomFruit() {
            return fruits[Math.floor(Math.random() * fruits.length)];
        }

        function createFruit() {
            if (!gameRunning) return;
            const fruitData = randomFruit();
            const fruit = document.createElement('div');
            fruit.className = 'fruit';
            fruit.style.left = randomX() + 'px';
            fruit.style.top = window.innerHeight + 'px';
            fruit.style.background = fruitData.color;
            fruit.innerText = fruitData.emoji;

            let y = window.innerHeight;
            let x = parseFloat(fruit.style.left);
            let vx = (Math.random() - 0.5) * 8;
            let vy = - (15 + Math.random() * 10);

            fruit.update = function() {
                x += vx;
                y += vy;
                vy += gravity * 0.2;
                fruit.style.left = x + 'px';
                fruit.style.top = y + 'px';
                if (y > window.innerHeight + 60) {
                    fruit.remove();
                    loseLife();
                }
            };

            fruit.slice = function() {
                if (!gameRunning) return;
                score++;
                scoreDisplay.innerText = 'Score: ' + score;
                fruit.style.transform = 'scale(0.2) rotate(720deg)';
                setTimeout(() => fruit.remove(), 100);
            };

            fruit.addEventListener('mousedown', fruit.slice);
            fruit.addEventListener('touchstart', fruit.slice);

            gameArea.appendChild(fruit);

            fruit._interval = setInterval(() => {
                if (!gameRunning) {
                    clearInterval(fruit._interval);
                    fruit.remove();
                    return;
                }
                fruit.update();
            }, 20);
        }

        function loseLife() {
            lives--;
            if (lives <= 0) {
                endGame();
            }
        }

        function endGame() {
            gameRunning = false;
            gameOverDiv.style.display = 'block';
            finalScore.innerText = `Game Over!\nFinal Score: ${score}`;
        }

        function startGame() {
            score = 0;
            lives = 3;
            gameRunning = true;
            scoreDisplay.innerText = 'Score: 0';
            gameOverDiv.style.display = 'none';
            // Remove all fruits
            document.querySelectorAll('.fruit').forEach(fruit => fruit.remove());
            // Start spawning fruits
            if (fruitInterval) clearInterval(fruitInterval);
            fruitInterval = setInterval(createFruit, 900);
        }

        restartBtn.onclick = startGame;

        // Start the game
        startGame();
    