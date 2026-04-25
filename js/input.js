/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
document.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();

    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
})

const initProb = Math.random();

if (initProb < 0.6) { newCol = BALLS[0].c; newRadius = BALLS[0].r }
else if (initProb < 0.8) { newCol = BALLS[1].c; newRadius = BALLS[1].r }
else if (initProb < 0.9) { newCol = BALLS[2].c; newRadius = BALLS[2].r }
else { newCol = BALLS[3].c; newRadius = BALLS[3].r }

canvas.addEventListener("mousedown", (e) => {
    if (e.button === 0 && timerDelay >= 0.5) {
        click = true;
        col = newCol;
        radius = newRadius

        balls.push({
            x: mouseX,
            y: mouseY > MIN_HEIGHT ? MIN_HEIGHT : mouseY,
            c: lastCol,
            r: lastRadius,
            mass: (BALLS.find((ballData) => Math.abs(ballData.r - lastRadius) < 0.1) || BALLS[0]).mass,
            lw: 4,
            vx: 0,
            vy: 0,
            angle: angle,
            grounded: false
        })
        lastCol = col;
        lastRadius = radius;

        const prob = Math.random();

        if (prob < 0.6) { newCol = BALLS[0].c; newRadius = BALLS[0].r }
        else if (prob < 0.8) { newCol = BALLS[1].c; newRadius = BALLS[1].r }
        else if (prob < 0.9) { newCol = BALLS[2].c; newRadius = BALLS[2].r }
        else { newCol = BALLS[3].c; newRadius = BALLS[3].r }
    }
})
document.addEventListener("mouseup", (e) => {
    if (e.button === 0 && timerDelay <= 0) {
        click = false;
    }
})
document.addEventListener("keydown", (e) => {
    if (e.code === "Escape") {

    }
})
document.addEventListener("keyup", () => { })