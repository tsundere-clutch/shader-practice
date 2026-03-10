let waveShader;
let asciiShader;

let buffer;

async function setup() {
  waveShader = await loadShader("/shaders/wave.vert", "/shaders/wave.frag");
  asciiShader = await loadShader("/shaders/ascii.vert", "/shaders/ascii.frag");

  pixelDensity(1);
  texture = createCanvas(windowWidth, windowHeight, WEBGL);
  buffer = createGraphics(width, height, WEBGL);
  noStroke();
}

function draw() {
  buffer.shader(waveShader);
  waveShader.setUniform("height", height);
  waveShader.setUniform("width", width);
  waveShader.setUniform("uResolution", [width, height]);
  waveShader.setUniform("uTime", millis());
  buffer.rect(0, 0, width, height);

  shader(asciiShader);
  asciiShader.setUniform("uTexture", buffer);
  asciiShader.setUniform("uResolution", [width, height]);
  asciiShader.setUniform("uTime", millis());
  rect(0, 0, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
