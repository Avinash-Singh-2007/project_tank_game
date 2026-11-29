const r = require("raylib");
const { toRadians, detectCollision } = require("./geometry");
const { createRandomParticles } = require("./particles");

const drawBody = function (rect, color, angle, origin) {
    const { x, y } = rect.coordinates;
    const { width, height } = rect;
    const tank = { x, y, width, height };

    r.DrawRectanglePro(tank, origin, angle, color);
};

const drawTopCircle = function (circle, color) {
    const { x, y } = circle.coordinates;
    r.DrawCircle(x, y, circle.radius, color);
};

const drawTank = function (tank, color) {
    const { outerRect, innerRect, riffle, barrel, circle, angle } = tank;

    drawBody(outerRect, color.outerRect, angle, { x: 40, y: 30 });
    drawBody(innerRect, color.innerRect, angle, { x: 25, y: 15 });
    drawBody(riffle, color.riffle, angle, { x: 0, y: 1 });
    drawBody(barrel, color.barrel, angle, { x: -60, y: 5 });
    drawTopCircle(circle, color.circle, angle);
};

const updatePosition = function ({ c, angle }) {
    c.x += Math.cos(toRadians(angle)) * 2;
    c.y += Math.sin(toRadians(angle)) * 2;
};

const updateAngle = function (tank) {
    tank.angle += 0.8 * tank.direction;
};

const updateDirectionAntiClockwise = function (tank) {
    tank.direction = -1;
};

const updateDirectionClockwise = function (tank) {
    tank.direction = 1;
};

const isOutOfScreenOnLeft = function (tank) {
    return tank.x <= 50;
};

const isOutOfScreenOnTop = function (tank) {
    return tank.y <= 100;
};

const isOutOfScreenOnRight = function (tank) {
    return tank.x >= 1350;
};

const isOutOfScreenOnBottom = function (tank) {
    return tank.y >= 850;
};

const handlePosition = function (tank, isOut, isMoving) {
    const { isLeftOut, isTopOut, isRightOut, isBottomOut } = isOut;
    const a = tank.angle % 360;

    if (isMoving && isBottomOut && a > 180 && a < 360) updatePosition(tank);
    if (isMoving && isRightOut && a > 90 && a < 270) updatePosition(tank);
    if (isMoving && isTopOut && a > 0 && a < 180) updatePosition(tank);
    if (isMoving && isLeftOut && (a > 270 || a < 90)) updatePosition(tank);
};

const isOutOfScreen = function (tank) {
    const isLeftOut = isOutOfScreenOnLeft(tank);
    const isTopOut = isOutOfScreenOnTop(tank);
    const isRightOut = isOutOfScreenOnRight(tank);
    const isBottomOut = isOutOfScreenOnBottom(tank);

    const outStatus = isLeftOut || isTopOut || isRightOut || isBottomOut;
    const isOut = { isLeftOut, isTopOut, isRightOut, isBottomOut };

    return { outStatus, isOut };
};

const updateTank1 = function (tank) {
    const isMoving = r.IsKeyDown(r.KEY_W);
    const isFiring = r.IsKeyDown(r.KEY_D);
    const isRotatingReverse = r.IsKeyDown(r.KEY_A);

    const { outStatus, isOut } = isOutOfScreen(tank.outerRect.coordinates);

    if (isRotatingReverse) updateDirectionAntiClockwise(tank);
    if (r.IsKeyReleased(r.KEY_A)) updateDirectionClockwise(tank);

    if (!isMoving && !isFiring) updateAngle(tank);
    if (isMoving && !outStatus) updatePosition(tank);

    if (outStatus) handlePosition(tank, isOut, isMoving);
};

const updateTank2 = function (tank) {
    const isMoving = r.IsKeyDown(r.KEY_UP);
    const isFiring = r.IsKeyDown(r.KEY_RIGHT);
    const isRotatingReverse = r.IsKeyDown(r.KEY_LEFT);

    const { outStatus, isOut } = isOutOfScreen(tank.outerRect.coordinates);

    if (isRotatingReverse) updateDirectionAntiClockwise(tank);
    if (r.IsKeyReleased(r.KEY_LEFT)) updateDirectionClockwise(tank);

    if (!isMoving && !isFiring) updateAngle(tank);
    if (isMoving && !outStatus) updatePosition(tank);

    if (outStatus) handlePosition(tank, isOut, isMoving);
};

const reduceLive = function (tank) {
    tank.lives -= 1;
};

const removeBullet = function (bullets, index) {
    bullets.splice(index, 1);
};

function checkDamage(bullets, tank, particles) {
    const { index, status } = hasCollision(bullets, tank.outerRect, tank.angle);
    if (!status) return;

    createRandomParticles(bullets[index], particles, 100);
    reduceLive(tank);
    removeBullet(bullets, index);
}

const updateTanks = function ({ tank1, tank2 }, particles) {
    updateTank1(tank1);
    updateTank2(tank2);

    checkDamage(tank2.bullets, tank1, particles);
    checkDamage(tank1.bullets, tank2, particles);
};

const hasCollision = function (bullets, rect, angle) {
    return detectCollision(bullets, rect, angle);
};

module.exports = { drawTank, updateTanks };
