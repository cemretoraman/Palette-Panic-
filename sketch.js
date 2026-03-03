// I got help from AI when creating the timer, the painting mechanics, and the different game states.

// ---------------- IMAGE BUTTONS ----------------
class imageButton {
  constructor(src, w, h, color) {
    this.color = color;
    this.btn = createButton("");
    this.btn.style("background", "url(" + src + ")");
    this.btn.style("border", "none");
    this.btn.style("background-size", "contain");
    this.btn.style("background-repeat", "no-repeat");
    this.btn.style("background-position", "center");
    this.btn.style("padding", "0");
    this.btn.style("background-color", "transparent");
    this.btn.style("transition", "transform 0.08s ease");
    this.btn.size(w, h);
  }

  position(x, y) {
    this.btn.position(x, y);
  }

  // Slightly shrink the buttons when pressed
  mousePressed() {
    this.btn.mousePressed(() => {
      currentColor = this.color;
      this.btn.style("transform", "scale(0.8)");
    });
    this.btn.mouseReleased(() => this.btn.style("transform", "scale(1)"));
  }
}

// ---------------- VARIABLES ----------------
// Images
let imgcanvas, imgpalette, imgchair, imgbrush, imgtimer, imgbrush2, imgpalette2;
let imgpicture = [];

// Fonts
let titleFont;
let gameFont;

let paintingLayer;
let currentColor = "#000000";
let currentRef;
let hasDrawn = false;

// Color buttons
let btnRed,
  btnOrange,
  btnYellow,
  btnGreen,
  btnBlue,
  btnPurple,
  btnPink,
  btnWhite,
  btnBlack,
  btnNavy;

// Start + Restart buttons
let startButton, restartButton;

// Camera button
let cameraButton;

// Canvas paint area
let canvasX = 48,
  canvasY = 397 - 50,
  canvasW = 322,
  canvasH = 172;

// Timer
let totalTime = 20;
let timeLeft = totalTime;
let startTime;
let gameState = "start";
let resultText = "";
let resultColor = "#000000";

// Score based messages
const lowScoreMessages = [
  "Museum rejects this instantly.",
  "You fought the timer...the timer won.",
  "The janitor already cleaned it.",
  "Let’s pretend this was intentional...",
];

const midLowScoreMessages = [
  "It’s… something.",
  "I see the vision...barely.",
  "We call this 'experimental'.",
  "Close enough? Maybe?",
];

const midHighScoreMessages = [
  "Okay, this can go on your fridge.",
  "The museum is considering it.",
  "Not bad, Picasso.",
  "Curators are pretending they understand it.",
];

const highScoreMessages = [
  "Frame it. Sign it. Sell it.",
  "Gallery opening when?",
  "A billionaire just bought this!",
  "This will be studied in art school.",
];

// ---------------- PRELOAD ----------------
function preload() {
  imgcanvas = loadImage("canvas.png");
  imgchair = loadImage("chair.png");
  imgpalette = loadImage("palette.png");
  imgbrush = loadImage("brush.png");
  imgbrush2 = loadImage("brush2.png");
  imgtimer = loadImage("timer.png");
  cameraButton = loadImage("camera.png");
  imgpixelbg = loadImage("pixelbg.png");
  imgpalette2 = loadImage("palette2.png");

  // Fonts
  gameFont = loadFont("PixelOperator.ttf");
  titleFont = loadFont("argentpixel.otf");

  // Reference images
  imgpicture[0] = loadImage("image1.jpg");
  imgpicture[1] = loadImage("image2.jpg");
  imgpicture[2] = loadImage("image3.jpg");
  imgpicture[3] = loadImage("image4.jpg");
  imgpicture[4] = loadImage("image5.jpg");
  imgpicture[5] = loadImage("image6.jpg");
  imgpicture[6] = loadImage("image7.jpg");
  imgpicture[7] = loadImage("image8.jpg");
  imgpicture[8] = loadImage("image9.jpg");
}

// ---------------- SETUP ----------------
function setup() {
  createCanvas(600, 750);
  textFont(gameFont);

  // Painting only inside the canvas
  paintingLayer = createGraphics(canvasW, canvasH);
  paintingLayer.clear();
  paintingLayer.strokeWeight(5);

  currentRef = random(imgpicture);

  startTime = millis();

  // Create & place color buttons
  btnRed = new imageButton("btn_red.png", 28, 28, "#FF4A4A");
  btnOrange = new imageButton("btn_orange.png", 28, 28, "#FFA03A");
  btnYellow = new imageButton("btn_yellow.png", 28, 28, "#FFE33D");
  btnGreen = new imageButton("btn_green.png", 28, 28, "#5BED44");
  btnBlue = new imageButton("btn_blue.png", 28, 28, "#40C9FF");
  btnPurple = new imageButton("btn_purple.png", 28, 28, "#C961FF");
  btnPink = new imageButton("btn_pink.png", 28, 28, "#FF62CC");
  btnWhite = new imageButton("btn_white.png", 28, 28, "#fff");
  btnBlack = new imageButton("btn_black.png", 28, 28, "#000");
  btnNavy = new imageButton("btn_navy.png", 28, 28, "#1f55cf");

  btnRed.position(405, 615 - 50);
  btnOrange.position(390, 655 - 50);
  btnYellow.position(390, 700 - 50);
  btnGreen.position(430, 730 - 50);
  btnBlue.position(475, 730 - 50);
  btnPurple.position(470, 685 - 50);
  btnPink.position(435, 645 - 50);
  btnNavy.position(510, 705 - 50);
  btnWhite.position(430, 685 - 50);
  btnBlack.position(510, 660 - 50);

  btnRed.mousePressed();
  btnOrange.mousePressed();
  btnYellow.mousePressed();
  btnGreen.mousePressed();
  btnBlue.mousePressed();
  btnPurple.mousePressed();
  btnPink.mousePressed();
  btnWhite.mousePressed();
  btnBlack.mousePressed();
  btnNavy.mousePressed();

  // Start + Restart Buttons
  startButton = createButton("START");
  styleButton(startButton);
  startButton.position(width / 2 - 50, height / 2 + 50);
  startButton.mousePressed(beginGame);

  restartButton = createButton("RESTART");
  styleButton(restartButton);
  restartButton.position(width / 2 - 60, 190 - 20);
  restartButton.hide();
  restartButton.mousePressed(restartGame);

  // Camera Button
  cameraButton = createButton("");
  cameraButton.style("background", "url('camera.png')");
  cameraButton.style("background-size", "contain");
  cameraButton.style("background-repeat", "no-repeat");
  cameraButton.style("border", "none");
  cameraButton.style("padding", "0");
  cameraButton.style("background-color", "transparent");
  cameraButton.style("cursor", "pointer");
  cameraButton.style("transition", "transform 0.1s");

  cameraButton.size(50, 50);
  cameraButton.position(510, 43);
  cameraButton.hide(); // Initially hidden

  cameraButton.mousePressed(() => {
    cameraButton.style("transform", "scale(0.8)");
    saveCanvasImage();
  });

  cameraButton.mouseReleased(() => {
    cameraButton.style("transform", "scale(1)");
  });
}

function styleButton(btn) {
  btn.size(110, 50);
  btn.style("font-size", "30px");
  btn.style("color", "white");
  btn.style("background-color", "#FF62CC");
  btn.style("border", "none");
}
// Hide the buttons on start screen
function updateButtonVisibility() {
  if (gameState === "start") {
    btnRed.btn.hide();
    btnOrange.btn.hide();
    btnYellow.btn.hide();
    btnGreen.btn.hide();
    btnBlue.btn.hide();
    btnPurple.btn.hide();
    btnPink.btn.hide();
    btnWhite.btn.hide();
    btnBlack.btn.hide();
    btnNavy.btn.hide();
  } else {
    btnRed.btn.show();
    btnOrange.btn.show();
    btnYellow.btn.show();
    btnGreen.btn.show();
    btnBlue.btn.show();
    btnPurple.btn.show();
    btnPink.btn.show();
    btnWhite.btn.show();
    btnBlack.btn.show();
    btnNavy.btn.show();
  }
}

// ---------------- DRAW ----------------
function draw() {
  updateButtonVisibility();

  if (gameState === "start") {
    showStartScreen();
    return;
  }

  if (gameState === "playing") {
    updateTimer();
    drawGameUI();
  }

  if (gameState === "finished") {
    drawGameUI();
    showResultScreen();
  }
}

// ---------------- GAME UI ----------------
function drawGameUI() {
  background("#78e3fe");
  fill("#e7c6ff");
  noStroke();
  rect(0, 500 - 50, 600, 300);

  // Place the images
  image(imgcanvas, 50, 300 - 50, 320, 550);
  image(imgchair, 410, 380 - 50, 150, 150);
  image(imgpalette, 360, 570 - 50, 210, 210);
  image(imgbrush, 50, 610 - 50, 20, 90);

  image(currentRef, 400, 240 - 50, 170, 170);
  image(paintingLayer, canvasX, canvasY);

  image(imgtimer, 30, 35, 40, 45);

  textAlign(CENTER, CENTER);
  textSize(45);
  fill("#FF62CC");
  strokeWeight(1);
  stroke("#FF62CC");
  text(nf(timeLeft, 2), 100, 53);
}

// ---------------- START + RESULT SCREEN ----------------
function showStartScreen() {
  fill("#78e3fe");
  rect(0, 0, width, height);
  textAlign(CENTER, CENTER);
  fill(255);
  textSize(50);
  stroke(255);
  strokeWeight(0.5);
  textFont(titleFont);
  textSize(50);
  text("PALETTE PANIC!", width / 2, height / 2 - 50);

  textFont(gameFont);
  textSize(26);
  text("Paint the reference before time ends! ", width / 2, height / 2 + 10);

  textFont(gameFont);
  textSize(26);
  text(" < Try your best! ", 450, height / 2 + 70);

  restartButton.hide();
  startButton.show();

  image(imgpixelbg, 0, 0, 600, 750);
  image(imgpalette2, 140, 410, 90, 90);
  image(imgbrush2, 80, 430, 50, 70);
}

function showResultScreen() {
  fill(255, 210, 230, 100);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);
  textSize(70);
  noStroke();
  fill(resultColor);
  text(resultText, width / 2, 100 - 20);

  restartButton.show();

  textSize(30);
  fill(255);
  stroke(255);
  strokeWeight(0.5);
  text(resultMessage, width / 2, 157 - 20);
}

// ---------------- TIMER ----------------
function updateTimer() {
  let elapsed = (millis() - startTime) / 1000;
  timeLeft = max(0, totalTime - floor(elapsed));

  if (timeLeft <= 0) endRound();
}

// ---------------- PAINTING ----------------
function mouseDragged() {
  if (gameState !== "playing") return;

  if (
    mouseX > canvasX &&
    mouseX < canvasX + canvasW &&
    mouseY > canvasY &&
    mouseY < canvasY + canvasH
  ) {
    hasDrawn = true;

    paintingLayer.stroke(currentColor);
    paintingLayer.line(
      mouseX - canvasX,
      mouseY - canvasY,
      pmouseX - canvasX,
      pmouseY - canvasY
    );
  }
}

// ---------------- GAME RESULT ----------------
function endRound() {
  gameState = "finished";
  timeLeft = 0;

  let score;

  if (!hasDrawn) {
    // If they didn't draw anything, guaranteed 0%
    score = floor(0);
  } else {
    // 60% chance: 0–50
    if (random() < 0.6) {
      score = floor(random(0, 51));
    } else {
      // 40% chance: 50–100
      score = floor(random(50, 101));
    }
  }

  resultText = score + "%";

  if (score >= 50) {
    resultColor = "#228b22"; // green
  } else {
    resultColor = "#FF4A4A"; // red
  }

  if (score >= 50) {
    resultColor = "#228b22";
    cameraButton.show(); // show camera ONLY for good scores (above 50%)
  } else {
    resultColor = "#FF4A4A";
    cameraButton.hide();
  }

  // -------- SCORE MESSAGE LOGIC --------
  if (score <= 20) {
    resultMessage = random(lowScoreMessages);
  } else if (score <= 49) {
    resultMessage = random(midLowScoreMessages);
  } else if (score <= 79) {
    resultMessage = random(midHighScoreMessages);
  } else {
    resultMessage = random(highScoreMessages);
  }
}

// ---------------- BUTTON ACTIONS ----------------
function beginGame() {
  gameState = "playing";
  startTime = millis();
  startButton.hide();
}

function restartGame() {
  paintingLayer.clear();
  currentRef = random(imgpicture);
  startTime = millis();
  timeLeft = totalTime;
  hasDrawn = false;
  restartButton.hide();
  gameState = "playing";

  cameraButton.hide();
}
function saveCanvasImage() {
  // Create a background the same size as the canvas area
  let exportLayer = createGraphics(canvasW, canvasH);

  // Fill background to match your canvas shape
  exportLayer.background(255); // white
  exportLayer.noStroke();

  // Draw the painting on top
  exportLayer.image(paintingLayer, 0, 0);

  // Save final merged image
  let finalImage = exportLayer.get();
  save(finalImage, "my.painting.png");
}
