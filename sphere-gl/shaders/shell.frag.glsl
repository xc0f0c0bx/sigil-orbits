#version 300 es
// Pitch shells and phonetic areas: glass spheres at the radius of each octave of the tonic, ray-traced per pixel.
// The outer sphere also carries the map of the sounds.
precision highp float;
in vec2 v_ndc;
uniform mat4 u_invViewProj;
uniform vec3 u_eye;
uniform float u_shells[4];   // radii, 0 = unused
uniform float u_show;        // 0 hides the shells, keeps the ground
uniform float u_areas;       // 0 hides the phonetic areas
uniform vec4 u_vow[16];      // xyz: place of a vowel on the outer sphere, w: how strongly it is sung now (0..1)
uniform int u_nVow;
uniform float u_zone[3];     // borders between lips | tongue tip | tongue back | throat: longitude on the near side, radians
out vec4 o;

// Phonetic areas. Vowels and consonants share one map on the three axes of the sphere:
//   x: formed at the front of the mouth (-) to the back (+): lips | tongue tip | tongue back | throat
//   y: mouth open (-) to closed (+)
//   z: vowels with rounded lips, voiceless consonants (-) to vowels with spread lips, voiced consonants (+)
vec3 areaColour(vec3 n) {
  vec3 c = mix(vec3(1.0, 0.70, 0.38), vec3(0.38, 0.62, 1.0), smoothstep(-0.55, 0.55, n.x));   // front amber, back blue
  c = mix(c, vec3(0.80, 0.46, 0.98), 0.55 * smoothstep(0.1, -0.6, n.z));                      // rounded lips: violet
  return c * (0.8 + 0.3 * n.y);                                                               // closed vowels brighter
}
vec3 areas(vec3 n) {
  vec3 c = areaColour(n);
  float wash = 0.12;
  float rxz = max(length(n.xz), 1e-4), lon = asin(clamp(n.x / rxz, -1.0, 1.0));   // the far side mirrors the near side
  float line = smoothstep(0.010, 0.0, abs(n.z));                                  // near side | far side
  for (int i = 0; i < 3; i++) line = max(line, smoothstep(0.010, 0.0, abs(lon - u_zone[i]) * rxz));
  float border = line * 0.34 * smoothstep(0.95, 0.84, abs(n.y));                  // the lines fade towards the poles
  vec3 acc = c * wash + vec3(0.6, 0.66, 0.85) * border;
  for (int i = 0; i < 16; i++) {
    if (i >= u_nVow) break;
    float ang = acos(clamp(dot(n, u_vow[i].xyz), -1.0, 1.0));
    float spot = exp(-ang * ang / 0.045), ring = smoothstep(0.03, 0.0, abs(ang - 0.30));     // the vowel's own patch
    acc += areaColour(u_vow[i].xyz) * (spot * (0.16 + 0.60 * u_vow[i].w) + ring * (0.16 + 0.45 * u_vow[i].w));
  }
  return acc;
}

float rim(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd), c = dot(ro, ro) - r * r, h = b * b - c;
  if (h < 0.0 || r <= 0.0) return 0.0;
  h = sqrt(h);
  float acc = 0.0;
  for (int k = 0; k < 2; k++) {                 // near and far wall of the sphere
    float t = k == 0 ? -b - h : -b + h;
    if (t < 0.0) continue;
    vec3 nrm = normalize(ro + rd * t);
    float f = pow(1.0 - abs(dot(nrm, rd)), 4.0);  // Fresnel: bright at grazing angles
    acc += f * (k == 0 ? 1.0 : 0.45);
  }
  return acc;
}

void main() {
  vec4 a = u_invViewProj * vec4(v_ndc, -1.0, 1.0), b = u_invViewProj * vec4(v_ndc, 1.0, 1.0);
  vec3 ro = u_eye, rd = normalize(b.xyz / b.w - a.xyz / a.w);
  vec3 ground = mix(vec3(0.027, 0.039, 0.07), vec3(0.05, 0.065, 0.11), 1.0 - length(v_ndc) * 0.6);
  float glass = rim(ro, rd, 1.0) * 0.38;
  for (int i = 0; i < 4; i++) glass += rim(ro, rd, u_shells[i]) * 0.28;
  // equator of the outer sphere: the circle of fifths of the bass
  float t = -ro.y / rd.y;
  if (t > 0.0) { float d = abs(length((ro + rd * t).xz) - 1.0); glass += smoothstep(0.012, 0.0, d) * 0.35; }
  vec3 tint = vec3(0.0);
  float bq = dot(ro, rd), hq = bq * bq - (dot(ro, ro) - 1.0);
  if (u_areas > 0.0 && hq > 0.0) {                 // near and far wall of the outer sphere
    hq = sqrt(hq);
    tint = areas(normalize(ro + rd * (-bq - hq))) + areas(normalize(ro + rd * (-bq + hq))) * 0.45;
  }
  o = vec4(ground + vec3(0.55, 0.62, 0.85) * glass * u_show + tint * u_areas, 1.0);
}
