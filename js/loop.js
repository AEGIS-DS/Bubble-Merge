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
        checkContainerCollisions(ball, deltaTime);
    }
}
function updateScores(deltaTime) {
    for (let i = scores.length - 1; i >= 0; i--) {
        let s = scores[i];

        s.life -= deltaTime;
        s.y -= deltaTime * 50;

        drawScore(s.value, s.x, s.y, s.life);
        if (s.life <= 0) {
            scores.splice(i, 1);
        }
    }
}
function update(currentTime) {
    if (gameOver) {
        drawGame();
        requestAnimationFrame(update);
        resetbtn.style.display = "block";
        return;
    }

    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    if (click) {
        timerDelay -= deltaTime;
        if (timerDelay <= 0) {
            timerDelay = 0.5;
            click = false;
        }
    }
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
        checkContainerCollisions(b, deltaTime);
    }
    // Controllo game over
    for (let b of balls) {
        if (b.y + b.r >= canvas.height) {
            lastScore = score;
            gameOver = true;
            break;
        }
    }
    
    bestScore = Math.max(score, lastScore);
    
    drawGame();
    updateScores(deltaTime);
    drawScoreboard();
    requestAnimationFrame(update);
}
requestAnimationFrame(update);