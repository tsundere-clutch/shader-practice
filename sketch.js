let waveShader;
let asciiShader;

let buffer;

const vert = `#version 300 es

precision highp float;

in vec3 aPosition;
in vec2 aTexCoord;

uniform vec2 uResolution;

out vec2 vTexCoord;
out vec2 vPos;

void main() {
    vTexCoord = aTexCoord;
    vec4 posVec4 = vec4(aPosition, 1.f);
    posVec4.xy = posVec4.xy * 2.f - 1.f;

    gl_Position = posVec4;
    vPos = vec2((gl_Position.x + 1.f) / 2.f * uResolution.x, (gl_Position.y + 1.f) / 2.f * uResolution.y);
}`;

const waveFrag = `#version 300 es

precision highp float;

#define PI 3.1415926;

uniform float uTime;
uniform vec2 uResolution;

layout (location = 1) out vec2 vPos;
layout (location = 0) out vec4 fragColor;

void main() {
    vec2 uv = (gl_FragCoord.xy - uResolution * 0.7f) / max(uResolution.x, uResolution.y) * 3.0f;

    float amplitude = 0.5f;
    float frequency = 1.f;
    float t = 0.0075f * (-uTime * 0.1f);

    float y = sin(uv.x * frequency);
    y += sin(uv.x * frequency * 2.1f + t) * 4.5f;
    y += sin(uv.x * frequency * 1.72f + t * 1.121f) * 4.0f;
    y += sin(uv.x * frequency * 2.221f + t * 0.437f) * 5.0f;
    y += sin(uv.x * frequency * 3.1122f + t * 4.269f) * 2.5f;
    y *= amplitude * 0.06f;

    float sinG = sin(uTime / 1000.f * 0.5f) - 0.5f;
    float pixel = smoothstep(-0.5f, y, uv.y);
    // float pixel = smoothstep(-1.8f, y, uv.y);
    fragColor = vec4(pixel, sinG, pixel * 0.5f, 1.f);
}`;
const asciiFrag = `#version 300 es

precision highp float;

uniform sampler2D uTexture;
uniform vec2 uResolution;

layout (location = 0) out vec4 fragColor;

float character(int n, vec2 p) {
    p = floor(p * vec2(-4.0f, 4.0f) + 2.5f);
    if (clamp(p.x, 0.0f, 4.0f) == p.x) {
        if (clamp(p.y, 0.0f, 4.0f) == p.y) {
            int a = int(floor(p.x + 0.5f) + 5.0f * floor(p.y + 0.5f));
            if (((n >> a) & 1) == 1)
                return 1.0f;
        }
    }
    return 0.0f;
}

void main() {
    vec2 pix = gl_FragCoord.xy;
    vec3 col = texture(uTexture, floor(pix / 16.f) * 16.f / uResolution.xy).rbg;

    float gray = 0.3f * col.r + 0.59f * col.g + 0.11f * col.b;

    int n = 4096;
    // n = gray > 0.5f ? 163153 : 65600;
    if (gray > 0.2f)
        n = 65600;    // :
    if (gray > 0.3f)
        n = 163153;   // *
    if (gray > 0.4f)
        n = 15255086; // o 
    if (gray > 0.5f)
        n = 15252014; // 8
    if (gray > 0.9f)
        n = 13195790; // @

    vec2 p = mod(pix / 8.0f, 2.0f) - vec2(1.0f);
    col *= character(n, p);
    fragColor = vec4(col, 1.f);
}`;

async function setup() {
  waveShader = await shader(vert, waveFrag);
  asciiShader = await loadShader(vert, asciiFrag);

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
