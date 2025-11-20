let player, gameArea;
let enemies = [];
let playerPos = { x: 100, y: 100 };
let playerSpeed = 5;
let enemySpeed = 3;
let gameRunning = false;

const startButton = document.getElementById("startButton");
const playerSpeedSlider = document.getElementById("playerSpeed");
const playerSpeedVal = document.getElementById("playerSpeedVal");
const enemySpeedSlider = document.getElementById("enemySpeed");
const enemySpeedVal = document.getElementById("enemySpeedVal");
const enemyCountInput = document.getElementById("enemyCount");
const enemyCountVal = document.getElementById("enemyCountVal");
const backgroundSelect = document.getElementById("background");
const configPanel = document.getElementById("config-panel");
const gameAreaDiv = document.getElementById("game-area");

playerSpeedSlider.addEventListener("input", () => playerSpeedVal.textContent = playerSpeedSlider.value);
enemySpeedSlider.addEventListener("input", () => enemySpeedVal.textContent = enemySpeedSlider.value);
enemyCountInput.addEventListener("input", () => enemyCountVal.textContent = enemyCountInput.value);

startButton.addEventListener("click", () => {
    playerSpeed = parseInt(playerSpeedSlider.value, 10);
    enemySpeed = parseInt(enemySpeedSlider.value, 10);
    const enemyCount = parseInt(enemyCountInput.value, 10);
    const bg = backgroundSelect.value;

    configPanel.style.display = "none";
    gameAreaDiv.style.display = "block";
    gameAreaDiv.style.backgroundColor = bg;

    player = document.getElementById("player");
    player.style.left = "100px";
    player.style.top = "100px";
    playerPos = { x: 100, y: 100 };

    enemies = [];
    gameAreaDiv.querySelectorAll(".enemy").forEach(e => e.remove());

    for (let i = 0; i < enemyCount; i++) {
        const e = document.createElement("div");
        e.classList.add("enemy");
        e.style.position = "absolute";

        let ex = Math.random() * (gameAreaDiv.clientWidth - 60);
        let ey = Math.random() * (gameAreaDiv.clientHeight - 60);

        e.style.left = ex + "px";
        e.style.top = ey + "px";

        gameAreaDiv.appendChild(e);

        enemies.push({ el: e, x: ex, y: ey });
    }

    gameRunning = true;
    requestAnimationFrame(gameLoop);
});

// CONTROLES DEL JUGADOR
const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

function movePlayer() {
    if (keys["ArrowUp"] && playerPos.y > 0) playerPos.y -= playerSpeed;
    if (keys["ArrowDown"] && playerPos.y < gameAreaDiv.clientHeight - 60) playerPos.y += playerSpeed;
    if (keys["ArrowLeft"] && playerPos.x > 0) playerPos.x -= playerSpeed;
    if (keys["ArrowRight"] && playerPos.x < gameAreaDiv.clientWidth - 60) playerPos.x += playerSpeed;

    player.style.left = playerPos.x + "px";
    player.style.top = playerPos.y + "px";
}

function moveEnemies() {
    enemies.forEach(enemy => {
        const dx = playerPos.x - enemy.x;
        const dy = playerPos.y - enemy.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        if (dist > 1) {
            enemy.x += (dx / dist) * enemySpeed;
            enemy.y += (dy / dist) * enemySpeed;
        }

        enemy.el.style.left = enemy.x + "px";
        enemy.el.style.top = enemy.y + "px";
    });
}

function checkCollision() {
    const pRect = player.getBoundingClientRect();

    for (let e of enemies) {
        const eRect = e.el.getBoundingClientRect();

        if (
            pRect.right > eRect.left &&
            pRect.left < eRect.right &&
            pRect.bottom > eRect.top &&
            pRect.top < eRect.bottom
        ) {
            // 💀 Cuando mueres, vuelve al menú de configuración
            alert("💀 ¡El payaso te atrapó!");
            gameRunning = false;
            gameAreaDiv.style.display = "none";
            configPanel.style.display = "block";
            enemies.forEach(en => en.el.remove());
            break;
        }
    }
}

function gameLoop() {
    if (!gameRunning) return;

    movePlayer();
    moveEnemies();
    checkCollision();

    requestAnimationFrame(gameLoop);
}
