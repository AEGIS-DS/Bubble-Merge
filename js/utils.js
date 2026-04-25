/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
function resetGame() {
    resetbtn.style.display = "none";
    balls = [];
    gameOver = false;
    lastCol = BALLS[0].c;
    lastRadius = BALLS[0].r;
    lastName = BALLS[0].name;
    col = BALLS[0].c;
    radius = BALLS[0].r;
    name = BALLS[0].name;
    score = 0;
}
function isBallInsideContainer(ball) {
    const baseY = canvas.height - CONTAINER_MARGIN;
    const topY = CONTAINER_MARGIN;
    const height = baseY - topY;
    const angle = 15 * Math.PI / 180;
    const tanAngle = Math.tan(angle);

    const leftBaseX = CONTAINER_MARGIN;
    const rightBaseX = canvas.width - CONTAINER_MARGIN;
    const leftTopX = leftBaseX - height * tanAngle;
    const rightTopX = rightBaseX + height * tanAngle;

    // Margine di sicurezza per gli spessori delle linee (pallina 4px + contenitore 3px + extra)
    const safetyMargin = 6;

    // Controlla se è sopra la base (con margine)
    if (ball.y + ball.r > baseY - safetyMargin) return false;

    // Calcola le posizioni X dei lati alle coordinate Y della pallina
    const leftXAtY = leftBaseX + (leftTopX - leftBaseX) * (baseY - ball.y) / height;
    const rightXAtY = rightBaseX + (rightTopX - rightBaseX) * (baseY - ball.y) / height;

    // Controlla se è tra i lati sinistro e destro (con margine)
    return ball.x - ball.r >= leftXAtY + safetyMargin && ball.x + ball.r <= rightXAtY - safetyMargin;
}