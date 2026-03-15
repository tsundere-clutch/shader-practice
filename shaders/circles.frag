#version 300 es

#define PI = 3.1415;
#define TWOPI 6.28318530718f

precision highp float;

in vec2 vPos;

uniform float uTime;
uniform vec2 uResolution;

layout (location = 0) out vec4 fragColor;

float sdCircle(vec2 p, float r) {
    // return distance(p, vec2(r));
    return length(p) - r;
}

float sdBox(in vec2 p, in vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0f)) + min(max(d.x, d.y), 0.0f);
}

void main() {
    vec2 uv = vec2(2.0f * gl_FragCoord.xy - uResolution.xy) / uResolution.y;

    float thickness = 0.05f;

    vec2 center = vec2(0.5f);

    float dCircle = sdCircle(uv, center.x);
    float dSquare = sdBox(uv, center);

    vec3 col = vec3(0.f);
    vec3 outline = vec3(1.f);

    float t = 2.f * uTime / 1000.f;

    float morthFactor = 1.f - ((1.f + cos(t)) / 2.f);

    float dMorth = mix(dCircle, dSquare, morthFactor);

    col = mix(col, outline, 1.f - smoothstep(0.f, 0.25f * thickness, dMorth));
    // col = mix(col, outline, 1.f - smoothstep(0.f, 0.5f * thickness, abs(dSquare)));

    // float d = sdCircle(uv, 0.25f);
    // float thickness = 0.8f;

    // float t = 2.f * uTime / 1000.f;
    // float a = atan(uv.y, uv.x);
    // float amp = 0.5f;
    // float fq = 1.f;
    // float y = sin(a * fq + t) / (3.f * fq);
    // y += sin(a * 12.f * fq + t) / (3.f * fq);
    // y += sin(a * 9.f * fq + t) / (9.f * fq);
    // y += sin(a * 36.f * fq + t) / (36.f * fq);
    // y *= amp * amp * 0.25f;

    // vec3 col = vec3(0.6f, .0f, .0f);
    // vec3 outlineCol = vec3(0.25f, 0.45f, 0.87f);
    // // col *= 1.0f - exp(-6.0f * abs(d));
    // col *= 0.8f + 0.2f * cos(150.0f * (d + y));
    // // col = mix(col, outlineCol, 1.f - smoothstep(0.f, 0.25f, abs(d + y)));
    // col = mix(col, outlineCol, 1.f - step(0.5f * thickness, abs(d + y)));

    // float amplitude = 0.1f;
    // float frequency = 1.f;
    // float y = sin(uv.x * frequency);
    // float t = 0.01f * (-uTime / 1000.f * 130.0f);
    // y += sin(uv.x * frequency * 2.1f + t) * 4.5f;
    // y += sin(uv.x * frequency * 1.72f + t * 1.121f) * 4.0f;
    // y += sin(uv.x * frequency * 2.221f + t * 0.437f) * 5.0f;
    // y += sin(uv.x * frequency * 3.1122f + t * 4.269f) * 2.5f;
    // y *= amplitude * 0.06f;

    // fragColor = vec4(vec3(d), 1.f);
    fragColor = vec4(col, 1.f);
}