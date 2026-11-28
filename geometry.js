const toRadians = function (degree) {
    return (degree * Math.PI) / 180;
};

const findDistance = function ({ x: x1, y: y1 }, { x: x2, y: y2 }) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
};

const detectCollision = function (circles, rect) {
    for (const circle of circles) {
        const distance = findDistance(circle, rect.coordinates);

        if (distance < rect.width) return true;
    }
    return false;
};

module.exports = { toRadians, detectCollision };
