#version 300 es
precision highp float;
in vec3 v_col;
in float v_side, v_alpha, v_glow;
out vec4 o;
void main() {
  float e = 1.0 - abs(v_side);                 // 1 in the middle of the ribbon, 0 at its edges
  float core = smoothstep(0.35, 0.85, e);
  float halo = e * e;
  vec3 col = v_col * (0.55 + 0.8 * core) + vec3(v_glow * core);
  o = vec4(col * v_alpha * (0.35 * halo + 0.75 * core), 1.0);   // additive blending: rgb carries the light
}
