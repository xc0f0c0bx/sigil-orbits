#version 300 es
precision highp float;
in vec3 v_col;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float g = exp(-d * d * 5.0) + smoothstep(0.32, 0.22, d);
  o = vec4((v_col * 0.8 + 0.5) * g, 1.0);
}
