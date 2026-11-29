const r = require("raylib");

const initializeImg = function () {
    const player1Img = r.LoadTexture("./assets/black_ninja.png");
    const player2Img = r.LoadTexture("./assets/red_ninja.png");
    const live = r.LoadTexture("./assets/lives.png");
    const liveWithoutColor = r.LoadTexture("./assets/heart_without_color.png");

    return { player1Img, player2Img, live, liveWithoutColor };
};

const displayScore = function (lives, liveImg, liveWC, x, Offset) {
    for (let i = 0; i < lives; i++) {
        const xOffset = i * Offset;
        r.DrawTextureEx(liveImg, { x: x + xOffset, y: 15 }, 0, 0.06, r.WHITE);
    }
    for (let i = lives; i < 3; i++) {
        const xOffset = i * Offset;
        r.DrawTextureEx(liveWC, { x: x + xOffset, y: 15 }, 0, 0.06, r.BLACK);
    }
};

const drawGameStatusBar = function (player1Live, player2Live, players) {
    const { player1Img, player2Img, live, liveWithoutColor } = initializeImg();
    const { player1, player2 } = players;

    r.DrawRectangle(0, 0, 1400, 50, r.LIGHTGRAY);
    r.DrawTextureEx(player1Img, { x: 20, y: -5 }, 0, 0.15, r.WHITE);
    r.DrawTextureEx(player2Img, { x: 1300, y: -3 }, 0, 0.09, r.WHITE);

    displayScore(player1Live, live, liveWithoutColor, 90, 40);
    displayScore(player2Live, live, liveWithoutColor, 1250, -40);

    if (player1.isWinner) {
        r.DrawRectangle(610, 530, 250, 70, r.LIGHTGRAY);
        r.DrawTextureEx(player1Img, { x: 600, y: 520 }, 0, 0.2, r.WHITE);
        r.DrawText("is Winner", 690, 560, 35, r.BLACK);
    }
    if (player2.isWinner) {
        r.DrawRectangle(580, 520, 250, 70, r.LIGHTGRAY);
        r.DrawTextureEx(player2Img, { x: 600, y: 520 }, 0, 0.1, r.WHITE);
        r.DrawText("is Winner", 660, 540, 35, r.RED);
    }
};

const drawGameOver = function (isGameOver) {
    if (!isGameOver) return;
    r.DrawRectangle(0, 50, 1400, 850, { r: 200, g: 200, b: 200, a: 130 });
    r.DrawRectangle(480, 380, 470, 100, r.LIGHTGRAY);
    r.DrawText("GAMEOVER", 500, 400, 75, { r: 30, g: 30, b: 30, a: 255 });
};

module.exports = {
    initializeImg,
    drawGameStatusBar,
    drawGameOver,
};
