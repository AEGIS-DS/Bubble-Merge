/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
function moveBall(ball, deltaTime) {
    const steps = Math.ceil(Math.max(Math.abs(ball.vx * deltaTime), Math.abs(ball.vy * deltaTime)) / 2); // passi di 2px
    const stepX = ball.vx * deltaTime / steps;
    const stepY = ball.vy * deltaTime / steps;

    for (let i = 0; i < steps; i++) {
        ball.x += stepX;
        ball.y += stepY;
        checkContainerCollisions(ball);
    }
}
function update(currentTime) {
    if (gameOver) {
        drawGame();
        requestAnimationFrame(update);
        return;
    }

    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    for (const b of balls) {
        if (!b.grounded) {
            b.vy += G * PX_PER_METER * deltaTime;
            b.vy *= 1 - (0.5 * deltaTime) / (b.mass || 1);
        }

        // Muovi la pallina con controllo collisioni continue
        moveBall(b, deltaTime);

        // Controllo se è grounded (solo sulla base)
        const baseY = canvas.height - CONTAINER_MARGIN;
        if (Math.abs(b.y + b.r - baseY) < 1 && Math.abs(b.vy) < SLEEP_V) {
            b.grounded = true;
        } else {
            b.grounded = false;
        }
    }

    checkCollisions(deltaTime);
    for (const b of balls) {
        checkContainerCollisions(b);
    }
    // Controllo game over
    for (let b of balls) {
        if (b.y + b.r >= canvas.height) {
            gameOver = true;
            break;
        }
    }

    drawGame();
    requestAnimationFrame(update);
}
requestAnimationFrame(update);