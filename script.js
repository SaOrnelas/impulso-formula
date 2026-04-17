let canvasSize;
let grSize;
let pg;

function getCanvasSize() {
  return windowWidth < 768 ? min(windowWidth * 0.82, 320) : 500;
}

function setup() {
  canvasSize = getCanvasSize();
  grSize = canvasSize;

  createCanvas(canvasSize, canvasSize);
  frameRate(30);
  pg = createGraphics(grSize, grSize);
}

function draw() {
  background(255);

  pg.clear();
  pg.fill(0);
  pg.textFont("Hind");
  pg.textSize(canvasSize / 5.6);
  pg.push();
  pg.translate(grSize / 2, grSize / 2);
  pg.textAlign(LEFT, CENTER);
  pg.textLeading(canvasSize / 7.6 - 20);
  pg.text("I=F▪△T", -canvasSize / 3.5, -canvasSize / 5.75, 180);
  pg.pop();

  let tilesX = 155;
  let tilesY = 5.2;

  let tileW = int(width / tilesX);
  let tileH = int(height / tilesY);

  for (let y = 0; y < tilesY; y++) {
    for (let x = 0; x < tilesX; x++) {
      let wave = int(sin(frameCount * 0.04 + (x * y) * 0.099) * 30);

      let sx = x * tileW + wave;
      let sy = y * tileH + wave * 0.5;
      let sw = tileW;
      let sh = tileH;

      let dx = x * tileW;
      let dy = y * tileH;
      let dw = tileW;
      let dh = tileH;

      copy(pg, sx, sy, sw, sh, dx, dy, dw, dh);
    }
  }
}

function windowResized() {
  const newSize = getCanvasSize();

  resizeCanvas(newSize, newSize);
  canvasSize = newSize;
  grSize = newSize;
  pg = createGraphics(grSize, grSize);
}
