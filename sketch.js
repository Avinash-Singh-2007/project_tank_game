const r = require("raylib");
const { drawTank, updateTanks } = require("./tank");
const { updateBullets, drawBullets } = require("./bullet");
const { initializeImg, drawGameStatusBar, drawGameOver } = require("./game");
const { drawParticles, moveParticles } = require("./particles");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const particles = [];

    const config = require("./config");
    const { SCREEN, PALETTE, tanks, game } = config;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, SCREEN.TITLE);
    r.SetTargetFPS(SCREEN.FPS);
    initializeImg();

    return { SCREEN, PALETTE, tanks, game, particles };
};

const updateGameState = function (game, player) {
    game.isGameOver = true;
    player.isWinner = true;
};

const update = function (world) {
    const { tanks, SCREEN, game } = world;
    const { tank1, tank2 } = tanks;
    const { player1, player2 } = game.players;

    if (game.isGameOver) return;

    updateTanks(tanks, world.particles);
    updateBullets(tanks, SCREEN);

    moveParticles(world.particles);

    if (!tank1.lives) updateGameState(game, player2);
    if (!tank2.lives) updateGameState(game, player1);
};

const draw = function (world) {
    const { PALETTE, tanks, game } = world;
    const { tank1, tank2 } = tanks;
    const { players } = game;

    r.BeginDrawing();
    r.ClearBackground(PALETTE.bg);

    drawTank(tank1, PALETTE.tank1);
    drawTank(tank2, PALETTE.tank2);

    drawBullets(tank1.bullets, PALETTE.tank1.bullets);
    drawBullets(tank2.bullets, PALETTE.tank1.bullets);
    drawParticles(world.particles);

    drawGameOver(game.isGameOver);
    drawGameStatusBar(tank1.lives, tank2.lives, players);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
