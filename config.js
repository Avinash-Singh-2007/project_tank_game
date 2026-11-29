const r = require("raylib");

const SCREEN = { WIDTH: 1400, HEIGHT: 900, FPS: 60, TITLE: "Tank" };

const PALETTE = {
    bg: r.RAYWHITE,
    tank1: {
        outerRect: { r: 15, g: 16, b: 20, a: 255 },
        innerRect: { r: 55, g: 58, b: 68, a: 255 },
        circle: { r: 135, g: 140, b: 153, a: 255 },
        riffle: { r: 105, g: 112, b: 125, a: 255 },
        barrel: { r: 35, g: 38, b: 46, a: 255 },
        bullets: { r: 235, g: 10, b: 10, a: 255 },
    },
    tank2: {
        outerRect: { r: 180, g: 20, b: 30, a: 255 },
        innerRect: { r: 55, g: 65, b: 85, a: 255 },
        circle: { r: 255, g: 190, b: 45, a: 255 },
        riffle: { r: 20, g: 20, b: 20, a: 255 },
        barrel: { r: 0, g: 0, b: 0, a: 255 },
        bullets: { r: 255, g: 20, b: 20, a: 255 },
    },
};

const tank1 = {
    angle: 0,
    c: { x: 200, y: 100 },
    direction: 1,
    lives: 3,
};
tank1.outerRect = { coordinates: tank1.c, width: 80, height: 60 };
tank1.innerRect = { coordinates: tank1.c, width: 50, height: 30 };
tank1.circle = { coordinates: tank1.c, radius: 6 };
tank1.riffle = { coordinates: tank1.c, width: 70, height: 2 };
tank1.barrel = { coordinates: tank1.c, width: 20, height: 10 };
tank1.bullets = [];

const tank2 = {
    angle: 0,
    c: { x: 1000, y: 800 },
    direction: 1,
    lives: 3,
};
tank2.outerRect = { coordinates: tank2.c, width: 80, height: 60 };
tank2.innerRect = { coordinates: tank2.c, width: 50, height: 30 };
tank2.circle = { coordinates: tank2.c, radius: 6 };
tank2.riffle = { coordinates: tank2.c, width: 70, height: 2 };
tank2.barrel = { coordinates: tank2.c, width: 20, height: 10 };
tank2.bullets = [];

const particles = [];

const players = {
    player1: { isWinner: false },
    player2: { isWinner: false },
};

const game = {
    isGameOver: false,
    players,
};

module.exports = { PALETTE, SCREEN, tanks: { tank1, tank2 }, game, particles };
