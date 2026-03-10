#version 300 es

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
}
