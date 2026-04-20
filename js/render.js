/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawContainer();
    drawDash();
    drawPreviewBalls();
    drawNextPreviewBall(newRadius, newCol);
    drawCanvasBalls();

    if (gameOver) {
        drawGameOver();
    }
}
function drawGameOver() {
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "bold 60px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);

    ctx.restore();
}
function drawBalls(x, y, r, c) {
    ctx.save();
    ctx.translate(x, y);

    ctx.beginPath();
    ctx.strokeStyle = "black"
    if (r > 45 && r < 47) {
        ctx.fillStyle = `hsl(${(performance.now() / 12) % 360}, 100%, 50%)`
    } else {
        ctx.fillStyle = c
    }
    ctx.lineWidth = 4;
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();

    ctx.restore();
}
function drawScore(v, posX, posY, a) {
    ctx.save();
    ctx.translate(posX, posY);

    ctx.globalAlpha = Math.max(0, a);

    ctx.fillStyle = "black";
    ctx.font = "bold 15px cursive";
    ctx.strokeText("+" + `${v}`, 0, 0);

    ctx.fillStyle = "white";
    ctx.font = "bold 15px cursive";
    ctx.fillText("+" + `${v}`, 0, 0);

    ctx.restore();

}
function drawScoreboard() {
    ctx.save();

    ctx.lineWidth = 4;
    ctx.strokeStyle = "black";
    ctx.strokeRect(-2, -2, 104, 44);
    ctx.fillStyle = "rgba(216, 216, 255, 0.5)";
    ctx.fillRect(0, 0, 100, 40);

    ctx.translate(10, 10);
    ctx.fillStyle = "black";
    ctx.font = "11px cursive";
    ctx.fillText("Score: " + `${score}`, 0, 8);
    ctx.fillText("Best: " + `${bestScore}`, 0, 20);

    ctx.restore();
}

function drawPreviewBalls(mx, my, r, c) {
    mx = mouseX;
    my = mouseY > MIN_HEIGHT ? MIN_HEIGHT : mouseY;
    r = radius;
    c = col;
    drawBalls(mx, my, r, c);
}
function drawDash() {
    let mx = mouseX;
    let my = mouseY > MIN_HEIGHT ? MIN_HEIGHT : mouseY;
    let maxMY = 405;
    ctx.save();

    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.3;
    ctx.setLineDash([30, 20]);
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(mx, maxMY);
    ctx.stroke();
    
    ctx.restore();
}
function drawNextPreviewBall(r, c) {
    ctx.save();
    ctx.translate(canvas.width - 75, 0);
    ctx.lineWidth = 4;
    ctx.fillStyle = "rgba(216, 216, 255, 0.5)"
    ctx.fillRect(0, 0, canvas.width, 75);
    ctx.strokeRect(0, 0, canvas.width, 75);

    ctx.beginPath();
    ctx.lineWidth = 4;
    ctx.fillStyle = c;
    ctx.arc(75 / 2, 75 / 2, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    ctx.restore();

}
function drawContainer() {
    const baseY = canvas.height - CONTAINER_MARGIN;
    const topY = CONTAINER_MARGIN;
    const height = baseY - topY;
    const angle = 15 * Math.PI / 180; // 15° in radianti
    const tanAngle = Math.tan(angle);

    // Punti del contenitore
    const leftBaseX = CONTAINER_MARGIN;
    const rightBaseX = canvas.width - CONTAINER_MARGIN;
    const leftTopX = leftBaseX - height * tanAngle;
    const rightTopX = rightBaseX + height * tanAngle;

    ctx.strokeStyle = "black";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(leftTopX, topY);
    ctx.lineTo(leftBaseX, baseY);
    ctx.lineTo(rightBaseX, baseY);
    ctx.lineTo(rightTopX, topY);
    ctx.stroke();
}
function drawCanvasBalls() {
    for (let b of balls) {
        drawBalls(b.x, b.y, b.r, b.c)
    }
}