const toRadians = function (degree) {
    return (degree * Math.PI) / 180;
};

const findDistance = function ({ x: x1, y: y1 }, { x: x2, y: y2 }) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
};

const detectCollision = function (circles, rect, angle) {
    const rad = toRadians(-angle);

    for (const index in circles) {
        const circle = circles[index];

        const dx = circle.x - rect.coordinates.x;
        const dy = circle.y - rect.coordinates.y;

        const x = dx * Math.cos(rad) - dy * Math.sin(rad);
        const y = dx * Math.sin(rad) + dy * Math.cos(rad);

        const cx = Math.max(-rect.width / 2, Math.min(x, rect.width / 2));
        const cy = Math.max(-rect.height / 2, Math.min(y, rect.height / 2));

        if (findDistance({ x, y }, { x: cx, y: cy }) <= circle.radius) {
            return { index, status: true };
        }
    }

    return { index: -1, status: false };
};

const moveParticle = function (origin, destination, speed) {
    const dx = destination.x - origin.x;
    const dy = destination.y - origin.y;

    const distance = findDistance(origin, destination);

    const x = dx / distance;
    const y = dy / distance;

    if (distance <= speed) return true;

    origin.x += x * speed;
    origin.y += y * speed;

    return false;
};

module.exports = { toRadians, detectCollision, moveParticle };
