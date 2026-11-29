const r = require("raylib");
const { toRadians, findDistance } = require("./geometry");

const createParticle = function (x, y, speed, bullet) {
    const radius = 3;
    const color = r.RED;

    const origin = { ...bullet };
    const destination = { x, y };

    return { speed, radius, color, origin, destination };
};

const createRandomParticle = function (bullet) {
    const angle = Math.random() * 360;
    const radius = Math.random() * 30;
    const speed = Math.ceil(Math.random() * 5);

    const x = bullet.x + radius * Math.cos(toRadians(angle));
    const y = bullet.y + radius * Math.sin(toRadians(angle));
    return createParticle(x, y, speed, bullet);
};

const createRandomParticles = function (bullet, particles, count) {
    for (let i = 0; i < count; i++) {
        particles.push(createRandomParticle(bullet));
    }
};

const move = function (origin, destination, speed) {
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

const moveParticles = function (particles) {
    for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        if (move(particle.origin, particle.destination, particle.speed)) {
            particles.splice(i, 1);
        }
    }
};

const drawParticles = function (particles) {
    for (const element of particles) {
        const { origin } = element;
        r.DrawCircle(origin.x, origin.y, element.radius, element.color);
    }
};

module.exports = { createRandomParticles, drawParticles, moveParticles };
