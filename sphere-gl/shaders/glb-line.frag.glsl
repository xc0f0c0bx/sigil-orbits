#version 300 es
precision highp float;
in vec3 v_col;
in float v_alpha;
out vec4 o;
void main() {
  if (v_alpha <= 0.0) discard;
  o = vec4(v_col * v_alpha, 1.0);   // use additive blending
}
