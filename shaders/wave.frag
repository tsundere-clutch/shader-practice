#version 300 es

precision highp float;

#define PI 3.1415926;

uniform float uTime;
uniform vec2 uResolution;

layout (location = 1) out vec2 vPos;
layout (location = 0) out vec4 fragColor;

void main() {
    vec2 uv = (gl_FragCoord.xy - uResolution * 0.7f) / max(uResolution.x, uResolution.y) * 3.0f;
    // vec2 uv = (gl_FragCoord.xy * 2.0f - uResolution.xy) / uResolution.y;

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
}