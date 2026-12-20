/* Fundalul viu: ciocolată topită, lucioasă, care curge încet.
   Degetul / mouse-ul o împinge ca pe o glazură caldă.
   Se randează la rezoluție redusă (rapid pe telefon), se oprește când tabul e ascuns,
   iar cu „reduce motion” rămâne un singur cadru, nemișcat.
   Folosire: <canvas id="bg" data-ton="ciocolata|caramel|zmeura"></canvas> + <script src="shader.js"></script> */
(function () {
  var cv = document.getElementById('bg');
  if (!cv) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var glazura = cv.dataset.forma === 'glazura';  /* glazura: banda de sus care se scurge în picături peste pagină */
  var gl = cv.getContext('webgl', { antialias: false, alpha: glazura, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) { cv.classList.add('fara-webgl'); return; }

  var TONURI = {
    ciocolata: { a: [0.07, 0.032, 0.018], b: [0.32, 0.15, 0.075], c: [0.70, 0.42, 0.22], l: [1.0, 0.86, 0.68] },
    caramel:   { a: [0.20, 0.09, 0.03],   b: [0.55, 0.29, 0.10],  c: [0.92, 0.66, 0.36], l: [1.0, 0.95, 0.82] },
    zmeura:    { a: [0.12, 0.02, 0.04],   b: [0.42, 0.06, 0.14],  c: [0.86, 0.36, 0.44], l: [1.0, 0.88, 0.90] },
    roz:       { a: [0.34, 0.07, 0.14],   b: [0.80, 0.34, 0.46],  c: [0.98, 0.68, 0.74], l: [1.0, 0.90, 0.92] }
  };
  var ton = TONURI[cv.dataset.ton] || TONURI.ciocolata;

  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 R; uniform float T; uniform vec2 M; uniform float P; uniform float G;',
    'uniform vec3 CA; uniform vec3 CB; uniform vec3 CC; uniform vec3 CL;',
    'float h(vec2 p){ p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 19.19); return fract(p.x * p.y); }',
    'float n(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), u.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), u.x), u.y); }',
    'float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);',
    '  for (int i = 0; i < 3; i++){ v += a * n(p); p = r * p * 2.03 + 1.7; a *= 0.5; } return v; }',
    /* înălțimea glazurii: zgomot deformat de el însuși (curgere lentă, ca un val gros) */
    'float H(vec2 p){',
    '  vec2 m = (M - 0.5) * vec2(R.x / R.y, 1.0);',
    '  float d = length(p - m);',
    '  p += (p - m) * P * 0.9 * exp(-d * d * 6.0);',
    '  vec2 q = vec2(fbm(p * 0.75 + vec2(0.0, T * 0.05)), fbm(p * 0.75 + vec2(5.2, 1.3) - T * 0.04));',
    '  vec2 r = vec2(fbm(p * 0.7 + 1.6 * q + vec2(1.7, 9.2) + T * 0.03), fbm(p * 0.7 + 1.6 * q + vec2(8.3, 2.8)));',
    '  return fbm(p * 0.6 + 1.8 * r);',
    '}',
    'void main(){',
    '  vec2 p = (gl_FragCoord.xy - 0.5 * R) / R.y;',
    '  float e = 4.0 / R.y;',
    '  float hc = H(p);',
    '  vec3 nr = normalize(vec3(2.0 * (hc - H(p + vec2(e, 0.0))), 2.0 * (hc - H(p + vec2(0.0, e))), e * 1.2));',
    '  vec3 L = normalize(vec3(-0.45, 0.65, 0.62));',
    '  vec3 V = vec3(0.0, 0.0, 1.0);',
    '  float dif = clamp(dot(nr, L), 0.0, 1.0);',
    '  float spe = pow(clamp(dot(reflect(-L, nr), V), 0.0, 1.0), 18.0);',
    '  float fre = pow(1.0 - clamp(nr.z, 0.0, 1.0), 2.0);',
    '  vec3 base = mix(CA, CB, smoothstep(0.25, 0.75, hc));',
    '  base = mix(base, CC, smoothstep(0.62, 0.9, hc) * 0.55);',
    '  vec3 col = base * (0.55 + 1.0 * dif) + CL * spe * 0.6 + CC * fre * 0.25;',
    '  vec2 uv = gl_FragCoord.xy / R;',
    '  float a = 1.0;',
    '  if (G > 0.5) {',
    /* marginea de jos: glazură groasă cu picături care atârnă și cresc încet */
    '    float x = uv.x * max(R.x / R.y, 1.7);',
    '    float pic = pow(n(vec2(x * 7.0, 1.3)), 3.2) * 0.55 + pow(n(vec2(x * 15.0, 7.1)), 5.0) * 0.25;',
    '    float marg = 0.30 - pic - 0.015 * sin(x * 3.0 + T * 0.2) - 0.03 * (0.5 + 0.5 * sin(T * 0.15 + x * 2.0)) * pic;',
    '    a = smoothstep(marg - 0.006, marg + 0.006, uv.y);',
    '    float rim = smoothstep(0.05, 0.0, uv.y - marg) * a;',
    '    col += CL * rim * 0.22;',
    '    col *= 1.0 - 0.25 * smoothstep(0.5, 1.0, uv.y);',
    '  } else {',
    '    col *= 1.0 - 0.35 * pow(length(uv - vec2(0.5, 0.55)) * 1.15, 2.4);',
    '  }',
    '  gl_FragColor = vec4(col, a);',
    '}'
  ].join('\n');

  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; }
  var vs = sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }');
  var fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { cv.classList.add('fara-webgl'); return; }
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'T', 'M', 'P', 'G', 'CA', 'CB', 'CC', 'CL'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
  gl.uniform3fv(U.CA, ton.a); gl.uniform3fv(U.CB, ton.b); gl.uniform3fv(U.CC, ton.c); gl.uniform3fv(U.CL, ton.l);
  gl.uniform1f(U.G, glazura ? 1 : 0);

  /* rezoluție: telefon mai mică, ca să nu se încălzească. Mărimea vine din canvas (tot ecranul sau doar banda de sus). */
  var mic = matchMedia('(max-width: 768px), (pointer: coarse)').matches;
  var SCALA = mic ? 0.4 : 0.5;
  function marime() {
    var w = Math.max(1, Math.round(cv.clientWidth * SCALA)), hh = Math.max(1, Math.round(cv.clientHeight * SCALA));
    if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; gl.viewport(0, 0, w, hh); }
    gl.uniform2f(U.R, w, hh);
  }
  marime(); addEventListener('resize', marime);

  /* nu desenăm când banda nu se vede (ai derulat mai jos) */
  var vizibil = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vizibil = e[0].isIntersecting; vizibil ? porneste() : opreste(); }).observe(cv);

  var mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, apasare = 0, tinta = 0;
  function muta(x, y) { var r = cv.getBoundingClientRect(); tx = (x - r.left) / r.width; ty = 1 - (y - r.top) / r.height; tinta = 1; }
  addEventListener('pointermove', function (e) { muta(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) muta(t.clientX, t.clientY); }, { passive: true });

  var t0 = performance.now(), rulez = false, id = 0, ult = 0, PAS = mic ? 1000 / 31 : 0;
  function cadru(now) {
    if (PAS && rulez && now - ult < PAS) { id = requestAnimationFrame(cadru); return; }
    ult = now;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    apasare += (tinta - apasare) * 0.05; tinta *= 0.985;
    gl.uniform1f(U.T, ((now - t0) / 1000) % 3600);
    gl.uniform2f(U.M, mx, my); gl.uniform1f(U.P, apasare);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (rulez) id = requestAnimationFrame(cadru);
  }
  function porneste() { if (rulez || document.hidden || !vizibil) return; rulez = true; id = requestAnimationFrame(cadru); }
  function opreste() { rulez = false; cancelAnimationFrame(id); }
  document.addEventListener('visibilitychange', function () { document.hidden ? opreste() : porneste(); });
  reduce.addEventListener('change', function () { reduce.matches ? (opreste(), cadru(performance.now())) : porneste(); });
  cadru(t0 + 8000);
  porneste();
})();
