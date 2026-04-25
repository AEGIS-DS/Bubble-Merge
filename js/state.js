/*
© 2026 ΔΣGIS
All rights reserved.

This code is property of ΔΣGIS.
Unauthorized copying, modification or distribution is strictly prohibited.
*/
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 660;
canvas.height = canvas.width;
const resetbtn = document.getElementById("resetBTN");

const G = 9.81 / 2;
const PX_PER_METER = 100;
const E = 0.65;
const SLEEP_V = 12;
const CONTAINER_MARGIN = 250;
const MIN_HEIGHT = 100;

let lastTime = performance.now();
let mouseX, mouseY, lmx, lmy, lastCol, lastRadius, lastName, newRadius, newCol;
let angle = 0;
let timerDelay = 0.5;
let click = false;
let color = [
    `rgba(113, 193, 241, 1)`,
    `rgba(135, 215, 122, 1)`,
    `rgba(216, 126, 223, 1)`,
    `rgba(241, 89, 103, 1)`,
    `rgba(234, 144, 97, 1)`,
    `rgba(237, 220, 106, 1)`,
    `rgba(231, 231, 255, 1)`,
    `hsl(${(performance.now() / 12) % 360}, 100%, 50%)`,
    `rgba(122,83,0, 1)`,
    `rgba(200,200,0, 1)`,
    `rgba(61, 127, 135, 1)`,
    `rgba(239, 131, 131, 1)`,
    `rgba(91, 114, 54, 1)`
];
const BALLS = [
    { r: 18, c: color[0], mass: 0.9 },
    { r: 22, c: color[1], mass: 1.3 },
    { r: 26, c: color[2], mass: 1.6 },
    { r: 30, c: color[3], mass: 1.9 },
    { r: 34, c: color[4], mass: 2.1 },
    { r: 38, c: color[5], mass: 2.4 },
    { r: 42, c: color[6], mass: 2.7 },
    { r: 46, c: color[7], mass: 3 },
    { r: 34.5, c: color[8], mass: 3.3 },
    { r: 35.5, c: color[9], mass: 3.6 },
    { r: 36.5, c: color[10], mass: 3.9 },
    { r: 37.5, c: color[11], mass: 4.2 },
    { r: 38.5, c: color[12], mass: 4.5 }
];

/*let rewards = [
    "ticket",
    "skin",
    "coins",
]*/
let col = BALLS[0].c;
let radius = BALLS[0].r;
let name = BALLS[0].name;

let balls = [];
let gameOver = false;
let summonableBalls = [];
let isPaused = false;
let mergeTimer = 0.3;
let score = 0;
let bestScore = null;
let lastScore = 0;
let scoreMultTimer = 0.5;
let scores = [];
let scoreFadeTime = 10;
let mult = 1;

// Inizializza le variabili
lastCol = BALLS[0].c;
lastRadius = BALLS[0].r;
lastName = BALLS[0].name;