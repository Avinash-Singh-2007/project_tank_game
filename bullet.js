const r = require("raylib");
const { toRadians } = require("./geometry");

const updatePosition = function (bullets) {
    for (const bullet of bullets) {
        bullet.x += Math.cos(toRadians(bullet.angle)) * 5;
        bullet.y += Math.sin(toRadians(bullet.angle)) * 5;
    }
};

const addBullet = function (tank) {
    const height = tank.outerRect.height + 15;
    const width = tank.riffle.width;

    const x =
        tank.outerRect.coordinates.x + Math.cos(toRadians(tank.angle)) * width;
    const y =
        tank.outerRect.coordinates.y + Math.sin(toRadians(tank.angle)) * height;

    tank.bullets.push({ x, y, radius: 4, angle: tank.angle });
};

const isOutOfScreen = function ({ x, y }, { WIDTH, HEIGHT }) {
    return x < 0 || x > WIDTH || y < 0 || y > HEIGHT;
};

const updateBullet1 = function (tank, SCREEN) {
    const { bullets } = tank;
    if (r.IsKeyPressed(r.KEY_D)) addBullet(tank);
    updatePosition(bullets);

    if (bullets.length && isOutOfScreen(bullets[0], SCREEN)) bullets.shift();
};

const updateBullet2 = function (tank, SCREEN) {
    const { bullets } = tank;
    if (r.IsKeyPressed(r.KEY_RIGHT)) addBullet(tank);
    updatePosition(bullets);

    if (bullets.length && isOutOfScreen(bullets[0], SCREEN)) bullets.shift();
};

const updateBullets = function (tanks, SCREEN) {
    const { tank1, tank2 } = tanks;

    updateBullet1(tank1, SCREEN);
    updateBullet2(tank2, SCREEN);
};

const drawBullets = function (bullets, color) {
    for (const bullet of bullets) {
        r.DrawCircleV(bullet, bullet.radius, color);
    }
};

module.exports = { updateBullets, drawBullets };
