#version 300 es
// Orbit ribbons: each point is drawn twice (side -1 / +1) and pushed apart on screen,
// so lines keep a constant pixel width at any zoom.
precision highp float;
in vec3 a_pos;      // point on its pitch sphere (|a_pos| = radius from pitch)
in vec3 a_prev;     // previous point of the same orbit
in vec3 a_next;     // next point of the same orbit
in float a_side;    // -1 or +1
in float a_t;       // time of the point, in whole notes
in vec3 a_col;      // voice or phrase colour
in vec4 a_info;     // x: consonant turn (1) or vowel turn (0), y: rest (1), z: pitch 0..1, w: frame line (1)
uniform mat4 u_view, u_proj;
uniform vec2 u_res;        // drawing buffer size in pixels
uniform float u_time;      // playhead, whole notes
uniform float u_trail;     // bright trail length, whole notes
uniform float u_width;     // base width in pixels
uniform float u_hideRests; // 1 when several voices share the stage
uniform float u_past;      // brightness of everything older than the trail
out vec3 v_col;
out float v_side, v_alpha, v_glow;

vec2 screen(vec4 c) { return c.xy / c.w * vec2(u_res.x / u_res.y, 1.0); }

void main() {
  mat4 vp = u_proj * u_view;
  vec4 c = vp * vec4(a_pos, 1.0);
  vec2 s = screen(c), sp = screen(vp * vec4(a_prev, 1.0)), sn = screen(vp * vec4(a_next, 1.0));
  vec2 d1 = s - sp, d2 = sn - s;
  vec2 t = (length(d1) > 1e-6 ? normalize(d1) : vec2(0.0)) + (length(d2) > 1e-6 ? normalize(d2) : vec2(0.0));
  t = length(t) > 1e-6 ? normalize(t) : vec2(1.0, 0.0);
  vec2 n = vec2(-t.y, t.x) / vec2(u_res.x / u_res.y, 1.0);
  float w = u_width * mix(1.0, 0.45, a_info.x) * mix(0.75, 1.25, a_info.z) * mix(1.0, 0.7, a_info.w);
  c.xy += n * a_side * w / u_res.y * c.w;
  gl_Position = c;

  float age = u_time - a_t;
  float alpha = age < 0.0 ? 0.0 : (age < u_trail ? 1.0 : u_past);        // future hidden, trail bright, past faint
  alpha *= 1.0 - a_info.y * u_hideRests;
  vec3 eye = (u_view * vec4(a_pos, 1.0)).xyz, mid = (u_view * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  alpha *= clamp(0.62 + (eye.z - mid.z) * 0.55, 0.22, 1.0);              // far side of the sphere dimmer
  v_alpha = alpha * mix(1.0, 0.55, a_info.w);
  v_glow = age >= 0.0 ? exp(-age * 18.0) : 0.0;                          // flash at the playhead
  v_col = a_col;
  v_side = a_side;
}
