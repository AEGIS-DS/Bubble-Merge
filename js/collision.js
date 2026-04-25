/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
function checkContainerCollisions(ball, deltaTime) {
    const baseY = canvas.height - CONTAINER_MARGIN;
    const topY = CONTAINER_MARGIN;
    const height = baseY - topY;
    const angle = 15 * Math.PI / 180;
    const tanAngle = Math.tan(angle);

    const leftBaseX = CONTAINER_MARGIN;
    const rightBaseX = canvas.width - CONTAINER_MARGIN;
    const leftTopX = leftBaseX - height * tanAngle;
    const rightTopX = rightBaseX + height * tanAngle;

    collideSegment(ball, leftBaseX, baseY, rightBaseX, baseY, deltaTime);
    collideSegment(ball, leftTopX, topY, leftBaseX, baseY, deltaTime);
    collideSegment(ball, rightTopX, topY, rightBaseX, baseY, deltaTime);
}
function collideSegment(ball, ax, ay, bx, by, deltaTime) {
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy;
    if (len2 === 0) return;

    const t = ((ball.x - ax) * vx + (ball.y - ay) * vy) / len2;
    const clampedT = Math.max(0, Math.min(1, t));
    const px = ax + vx * clampedT;
    const py = ay + vy * clampedT;

    const dx = ball.x - px;
    const dy = ball.y - py;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance === 0) return;

    const hitRadius = ball.r + 5
    if (distance < ball.r + 5) {
        const nx = dx / distance;
        const ny = dy / distance;
        const overlap = hitRadius - distance;
        ball.x += nx * overlap;
        ball.y += ny * overlap;

        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) {
            if (Math.abs(dot) < 35) {
                ball.vx -= dot * nx;
                ball.vy -= dot * ny;
            } else {
                ball.vx -= 2 * dot * nx * E;
                ball.vy -= 2 * dot * ny * E;
            }
            const tx = -ny; // tangente
            const ty = nx;
    
            // velocità lungo il piano
            const vt = ball.vx * tx + ball.vy * ty;
    
            // rotazione
            ball.angle = (ball.angle || 0) + (vt / ball.r) * deltaTime;
        }
    }
}
function checkCollisions(deltaTime) {
    mergeTimer -= deltaTime;
    scoreMultTimer -= deltaTime;
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            const b1 = balls[i];
            const b2 = balls[j];

            const dx = b2.x - b1.x;
            const dy = b2.y - b1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const minDistance = b1.r + b2.r;

            if (distance < minDistance) {
                if (b1.r === b2.r && distance <= minDistance && mergeTimer <= 0) {
                    let lvl = -1;
                    for (let k = 0; k < BALLS.length; k++) {
                        if (Math.abs(BALLS[k].r - b1.r) < 0.1) {
                            lvl = k + 1;
                            break;
                        }
                    }

                    if (lvl < BALLS.length) {
                        const newBall = {
                            x: (b1.x + b2.x) / 2,
                            y: (b1.y + b2.y) / 2,
                            c: BALLS[lvl].c,
                            r: BALLS[lvl].r,
                            mass: BALLS[lvl].mass,
                            name: BALLS[lvl].name,
                            lw: 4,
                            vx: 0,
                            vy: 0,
                            grounded: false
                        };

                        balls.splice(j, 1);
                        balls.splice(i, 1);
                        balls.push(newBall);
                        if (scoreMultTimer > 0) {
                            scoreMultTimer = 0.5;
                            mult++
                            if (mult >= 10) {
                                mult = 10;
                            }
                        } else {
                            mult = 1;
                        }
                        scoreMultTimer = 0.5;
                        mergeTimer = 0.3;
                        const val = 10 * mult;
                        score += val;
                        scores.push({
                            x: newBall.x,
                            y: newBall.y,
                            value: val,
                            life: 1
                        });
                        return;
                    }
                }
                if (distance <= 0) continue;

                const nx = dx / distance;
                const ny = dy / distance;
                const m1 = b1.mass || 1;
                const m2 = b2.mass || 1;

                const overlap = minDistance - distance;
                const separation1 = (overlap * m2) / (m1 + m2);
                const separation2 = (overlap * m1) / (m1 + m2);

                b1.x -= nx * separation1;
                b1.y -= ny * separation1;
                b2.x += nx * separation2;
                b2.y += ny * separation2;

                const rvx = b2.vx - b1.vx;
                const rvy = b2.vy - b1.vy;
                const velAlongNormal = rvx * nx + rvy * ny;

                if (velAlongNormal > 0) continue;

                const jImpulse = -(1 + E) * velAlongNormal / ((1 / m1) + (1 / m2));
                const impulseX = jImpulse * nx;
                const impulseY = jImpulse * ny;

                b1.vx -= impulseX / m1;
                b1.vy -= impulseY / m1;
                b2.vx += impulseX / m2;
                b2.vy += impulseY / m2;
            }
        }
    }
}