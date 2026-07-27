const player = document.querySelector(".player");
const arrows = document.querySelectorAll(".arrow");
const scoreText = document.getElementById("score");
const gameOverDiv = document.getElementById("gm");

let playerY = 180;
let score = 0;
let gameRunning = true;
document.addEventListener("keydown", (e) => {

    if (!gameRunning) return;

    if (e.key === "ArrowUp") {
        playerY -= 20;
        if (playerY < 0) playerY = 0;
    }

    if (e.key === "ArrowDown") {
        playerY += 20;
        if (playerY > 460) playerY = 460;
    }

    player.style.top = playerY + "px";
});
let arrowData = [];

arrows.forEach((arrow, index) => {

    arrowData.push({
        element: arrow,
        x: 600 + index * 200,
        y: Math.random() * 450,
        speed: 6 + index * 2
    });

    arrow.style.left = (600 + index * 200) + "px";
    arrow.style.top = arrowData[index].y + "px";

});


// Main Game Loop
let gameLoop = setInterval(() => {

    if (!gameRunning) return;

    arrowData.forEach((arrow) => {

        arrow.x -= arrow.speed;

        if (arrow.x < -60) {

            arrow.x = 600;
            arrow.y = Math.random() * 450;

            arrow.element.style.top = arrow.y + "px";

            score++;
            scoreText.innerText = score;
        }

        arrow.element.style.left = arrow.x + "px";

    });

    checkCollision();

}, 20);


// Collision
function checkCollision() {

    const playerRect = player.getBoundingClientRect();

    for (let arrow of arrowData) {

        const arrowRect = arrow.element.getBoundingClientRect();

        if (
            playerRect.left < arrowRect.right &&
            playerRect.right > arrowRect.left &&
            playerRect.top < arrowRect.bottom &&
            playerRect.bottom > arrowRect.top
        ) {

            gameRunning = false;
            clearInterval(gameLoop);

            gameOverDiv.style.display = "flex";
            return;
        }
    }
}