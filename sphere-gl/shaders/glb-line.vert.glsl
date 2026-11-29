#version 300 es
// Line shader for the exported .glb models (three.js RawShaderMaterial, glslVersion GLSL3).
// Attribute names as three.js's GLTFLoader names them: position, color, _time, _pitch, _consonant.
// In another engine, map POSITION, COLOR_0, _TIME, _PITCH and _CONSONANT to these inputs.
precision highp float;
in vec3 position;     // point on its pitch sphere
in vec3 color;        // voice or phrase colour
in float _time;       // whole notes from the start of the excerpt
in float _pitch;      // MIDI note number (60 = middle C)
in float _consonant;  // 1 on a consonant turn
uniform mat4 modelViewMatrix, projectionMatrix;
uniform float u_time;    // playhead in whole notes (a large value shows everything)
uniform float u_trail;   // bright trail length in whole notes
out vec3 v_col;
out float v_alpha;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  float age = u_time - _time;
  v_alpha = age < 0.0 ? 0.0 : (age < u_trail ? 1.0 : 0.16);
  v_alpha *= _consonant > 0.5 ? 0.5 : 1.0;
  v_col = color * mix(0.8, 1.2, clamp((_pitch - 36.0) / 48.0, 0.0, 1.0));   // higher notes slightly brighter
}
