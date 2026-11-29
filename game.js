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

const drawGameStatusBar = function (player1Live, player2Live) {
    const { player1Img, player2Img, live, liveWithoutColor } = initializeImg();

    r.DrawRectangle(0, 0, 1400, 50, r.LIGHTGRAY);
    r.DrawTextureEx(player1Img, { x: 20, y: -5 }, 0, 0.15, r.WHITE);
    r.DrawTextureEx(player2Img, { x: 1300, y: -3 }, 0, 0.09, r.WHITE);

    displayScore(player1Live, live, liveWithoutColor, 90, 40);
    displayScore(player2Live, live, liveWithoutColor, 1250, -40);
};

const drawGameOver = function (isGameOver) {
    if (!isGameOver) return;
    r.DrawRectangle(0, 50, 1400, 850, { r: 255, g: 255, b: 255, a: 100 });
    r.DrawText("GAMEOVER", 300, 300, 40, r.DARKGRAY);
};

module.exports = {
    initializeImg,
    drawGameStatusBar,
    drawGameOver,
};
