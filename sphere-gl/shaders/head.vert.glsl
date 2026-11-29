#version 300 es
// The note each voice sings right now, as a point sprite.
precision highp float;
in vec3 a_pos;
in vec3 a_col;
uniform mat4 u_view, u_proj;
uniform float u_size;
out vec3 v_col;
void main() {
  gl_Position = u_proj * u_view * vec4(a_pos, 1.0);
  gl_PointSize = u_size / gl_Position.w;
  v_col = a_col;
}
