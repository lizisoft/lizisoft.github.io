/**
 * 全站固定满屏 WebGL GLSL 光学流体与滚动编排着色器舞台（120fps 全 GPU 并行）
 *
 * 视觉编排：
 * - 首页顶部 (scroll = 0)：全屏中央呈现真实球面折射光学日蚀环 + 折射滚动的 LIZI STUDIO 字标
 * - 向下滚动时 (scroll > 0)：日蚀环沿 Z 轴向镜头推进放大穿行淡出，无缝过渡为贯穿全页的
 *   3D 建筑光波拓扑曲面（丝绸液态银灰光带随滚动进度持续变形）
 * - 鼠标移动：实时在 GPU 着色器中拖曳液态银光尾迹并驱动日蚀主光源环绕
 * - 鼠标点击：全屏发射物理液态光学冲击波涟漪
 */

const VERTEX_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision highp float;

varying vec2 v_uv;
uniform sampler2D u_textTex;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scroll;      // 0..1 overall page scroll
uniform float u_heroFade;    // 1 at hero top on homepage, 0 elsewhere or scrolled down
uniform float u_heroZoom;    // 0..1 scroll fly-through zoom
uniform vec2 u_mouse;        // 0..1 screen uv
uniform vec2 u_mouseVel;     // smoothed mouse velocity
uniform vec2 u_ripplePos;    // 0..1
uniform float u_rippleAge;   // seconds

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

vec4 sampleMarquee(vec2 uv, float scrollX) {
  float ty = (uv.y - 0.655) * 4.8 + 0.5;
  if (ty < 0.0 || ty > 1.0) return vec4(0.0);
  float tx = fract(uv.x * 1.45 + scrollX);
  return texture2D(u_textTex, vec2(tx, 1.0 - ty));
}

float sampleBlurText(vec2 uv, float scrollX, float b) {
  float c = sampleMarquee(uv, scrollX).a * 0.36;
  c += sampleMarquee(uv + vec2(b, 0.0), scrollX).a * 0.16;
  c += sampleMarquee(uv - vec2(b, 0.0), scrollX).a * 0.16;
  c += sampleMarquee(uv + vec2(0.0, b * 1.5), scrollX).a * 0.16;
  c += sampleMarquee(uv - vec2(0.0, b * 1.5), scrollX).a * 0.16;
  return c;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(1.0, u_res.y);

  // 点击液态光学冲击波（全局生效）
  vec2 rDelta = (uv - u_ripplePos) * vec2(aspect, 1.0);
  float rDist = length(rDelta);
  float rippleRadius = u_rippleAge * 1.25;
  float rippleWave = exp(-pow((rDist - rippleRadius) * 10.5, 2.0)) * exp(-u_rippleAge * 1.9);
  vec2 wUv = uv + normalize(rDelta + 0.0001) * rippleWave * 0.018;

  // 鼠标近场液态扭曲（全屏丝滑液态银雾）
  vec2 mDelta = (wUv - u_mouse) * vec2(aspect, 1.0);
  float mDist = length(mDelta);
  float mouseField = exp(-mDist * mDist * 7.5);
  float velMag = clamp(length(u_mouseVel) * 16.0, 0.0, 1.2);
  wUv -= mDelta * mouseField * (0.018 + 0.024 * velMag);

  // =========================================================================
  // 层 1：贯穿全站的 3D 滚动建筑液态银波（随滚动与时间实时演化）
  // =========================================================================
  vec2 pFlow = (wUv - 0.5) * vec2(aspect, 1.0);
  float scrollPhase = u_scroll * 4.2;
  float q = fbm(pFlow * 1.65 + vec2(u_time * 0.08, -scrollPhase * 0.35));
  float r = fbm(pFlow * 2.1 + vec2(q * 1.8 - u_time * 0.06, scrollPhase * 0.5));

  // 细腻的高级等高光带（极细银白拓扑丝绸感）
  float contour = sin((pFlow.y * 5.2 + r * 4.2 - u_time * 0.38 + scrollPhase) * 3.14159);
  float silkLine = smoothstep(0.955, 0.996, abs(contour)) * 0.068;
  float silkGlow = smoothstep(0.42, 0.96, r) * 0.024;

  // 鼠标周围动态液态银白光晕
  float cursorMist = mouseField * (0.055 + 0.065 * velMag);
  vec3 bgCol = vec3(silkGlow + silkLine + cursorMist) * vec3(0.96, 0.97, 1.0);

  // 点击全屏细银冲击环
  bgCol += vec3(0.94, 0.96, 1.0) * rippleWave * 0.22;

  // =========================================================================
  // 层 2：首页首屏 3D 光学日蚀透镜（纯粹单色黑曜石玻璃折射，随向下滚动 3D 穿镜）
  // =========================================================================
  vec3 col = bgCol;
  if (u_heroFade > 0.005) {
    vec2 mNorm = (u_mouse - 0.5) * 2.0;
    vec2 center = vec2(0.5, 0.655) + mNorm * vec2(0.018, -0.014);
    // 滚动穿镜放大效果
    float zoomScale = 1.0 + u_heroZoom * 2.4;
    vec2 ep = (wUv - center) * vec2(aspect, 1.0);
    float d = length(ep);
    float baseRadius = min(0.132, 0.124 * aspect) * zoomScale;
    float scrollX = u_time * 0.064 + u_heroZoom * 0.35;

    // 背景景深 LIZI STUDIO 品牌字标（单色光学柔焦）
    float edgeMask = smoothstep(0.04, 0.24, uv.x) * smoothstep(0.96, 0.76, uv.x);
    float bandMask = smoothstep(0.45, 0.56, uv.y) * smoothstep(0.86, 0.75, uv.y);
    float bgBlur = 0.0085;
    float bgAlpha = sampleBlurText(wUv, scrollX, bgBlur);
    vec3 heroCol = vec3(bgAlpha) * 0.28 * edgeMask * bandMask;

    // 真实球面透镜折射（克制高级的 1.5% 光学棱镜微色散，绝不出现彩虹斑）
    float inside = 1.0 - smoothstep(baseRadius - 0.003, baseRadius + 0.003, d);
    if (inside > 0.001) {
      float nd = clamp(d / max(0.001, baseRadius), 0.0, 1.0);
      float z = sqrt(max(0.0, 1.0 - nd * nd));
      float bend = pow(nd, 2.0) * 0.115;
      vec2 refrDir = ep / max(d, 0.0001);
      vec2 gUvR = wUv - refrDir * bend * vec2(1.0 / aspect, 1.0) * 1.016;
      vec2 gUvG = wUv - refrDir * bend * vec2(1.0 / aspect, 1.0) * 1.000;
      vec2 gUvB = wUv - refrDir * bend * vec2(1.0 / aspect, 1.0) * 0.984;

      float innerBlur = mix(0.0018, 0.0065, nd * nd);
      float gR = sampleBlurText(gUvR, scrollX * 1.02, innerBlur);
      float gG = sampleBlurText(gUvG, scrollX * 1.02, innerBlur);
      float gB = sampleBlurText(gUvB, scrollX * 1.02, innerBlur);

      vec3 glassText = vec3(gR, gG, gB) * (0.48 + 0.32 * (1.0 - nd));
      float fresnel = pow(nd, 3.4) * 0.26;
      vec3 glassCol = mix(vec3(0.018, 0.02, 0.024), glassText, 0.88) + vec3(fresnel * 0.92);
      glassCol *= (0.48 + 0.52 * z) + fresnel * 0.7;

      heroCol = mix(heroCol, glassCol, inside);
    }

    // 动态环绕光源日蚀光弧（收敛光晕半径，避免溢入下方主标题）
    vec2 lightDir = normalize(vec2(mNorm.x * 0.78 + sin(u_time * 0.6) * 0.16, -0.82 - mNorm.y * 0.38));
    vec2 dir = ep / max(d, 0.0001);
    float lightAlign = clamp(dot(dir, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    float coronaPower = pow(lightAlign, 3.5);

    float ringDist = abs(d - baseRadius);
    float crispRing = exp(-pow(ringDist / 0.0024, 2.0));
    float softGlow = exp(-pow(ringDist / 0.017, 2.0));
    float wideHalo = exp(-pow(ringDist / 0.055, 2.0)) * coronaPower;

    vec3 rimTint = mix(vec3(0.92, 0.95, 1.0), vec3(1.0, 0.98, 0.96), lightAlign);
    heroCol += rimTint * crispRing * (0.24 + 1.25 * coronaPower);
    heroCol += rimTint * softGlow * (0.045 + 0.38 * coronaPower);
    heroCol += vec3(0.96, 0.97, 1.0) * wideHalo * 0.16;

    col = mix(bgCol, bgCol * 0.42 + heroCol, u_heroFade);
  }

  // 细微电影胶片颗粒，避免暗部 8bit 色带
  float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.015;
  col = max(vec3(0.0), col + grain);

  gl_FragColor = vec4(col, 1.0);
}
`;

function createTextTextureCanvas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = '700 134px Manrope, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('LIZI STUDIO', c.width / 2, c.height / 2 + 4);
  }
  return c;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function initGlobalWebglStage(hasHeroEclipse = false): void {
  let canvas = document.getElementById('global-webgl-stage') as HTMLCanvasElement | null;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'global-webgl-stage';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
  }

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance'
  });

  if (!gl) {
    canvas.remove();
    return;
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  if (!vs || !fs) {
    canvas.remove();
    return;
  }

  const program = gl.createProgram();
  if (!program) return;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const quadBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  const uploadText = () => {
    const texCanvas = createTextTextureCanvas();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
  };
  uploadText();
  document.fonts?.ready.then(uploadText).catch(() => {});

  const uTextTex = gl.getUniformLocation(program, 'u_textTex');
  const uRes = gl.getUniformLocation(program, 'u_res');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uScroll = gl.getUniformLocation(program, 'u_scroll');
  const uHeroFade = gl.getUniformLocation(program, 'u_heroFade');
  const uHeroZoom = gl.getUniformLocation(program, 'u_heroZoom');
  const uMouse = gl.getUniformLocation(program, 'u_mouse');
  const uMouseVel = gl.getUniformLocation(program, 'u_mouseVel');
  const uRipplePos = gl.getUniformLocation(program, 'u_ripplePos');
  const uRippleAge = gl.getUniformLocation(program, 'u_rippleAge');

  gl.uniform1i(uTextTex, 0);

  let width = window.innerWidth;
  let height = window.innerHeight;
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let velX = 0;
  let velY = 0;
  let smoothScroll = 0;
  let rippleX = 0.5;
  let rippleY = 0.5;
  let rippleStart = -10;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    width = Math.max(320, Math.round(window.innerWidth * dpr));
    height = Math.max(320, Math.round(window.innerHeight * dpr));
    canvas!.width = width;
    canvas!.height = height;
    gl.viewport(0, 0, width, height);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'pointermove',
    (event) => {
      targetMouseX = event.clientX / Math.max(1, window.innerWidth);
      targetMouseY = 1 - event.clientY / Math.max(1, window.innerHeight);
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (event) => {
      rippleX = event.clientX / Math.max(1, window.innerWidth);
      rippleY = 1 - event.clientY / Math.max(1, window.innerHeight);
      rippleStart = performance.now() * 0.001;
    },
    { passive: true }
  );

  const startTime = performance.now() * 0.001;

  const render = (nowMs: number) => {
    if (!document.hidden) {
      const nowSec = nowMs * 0.001;
      const t = nowSec - startTime;

      const prevX = mouseX;
      const prevY = mouseY;
      mouseX += (targetMouseX - mouseX) * 0.09;
      mouseY += (targetMouseY - mouseY) * 0.09;
      velX = velX * 0.85 + (mouseX - prevX) * 0.8;
      velY = velY * 0.85 + (mouseY - prevY) * 0.8;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const rawScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      smoothScroll += (rawScroll - smoothScroll) * 0.1;

      // 首屏向下滚动 0 ~ 0.85 屏高度期间，日蚀环向镜头推进穿镜并自然淡出
      const heroProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(420, window.innerHeight * 0.82)));
      const heroFade = hasHeroEclipse ? Math.max(0, 1 - heroProgress * 1.15) : 0;

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform1f(uHeroFade, heroFade);
      gl.uniform1f(uHeroZoom, heroProgress);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform2f(uMouseVel, velX, velY);
      gl.uniform2f(uRipplePos, rippleX, rippleY);
      gl.uniform1f(uRippleAge, Math.min(10, Math.max(0, nowSec - rippleStart)));

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    window.requestAnimationFrame(render);
  };

  window.requestAnimationFrame(render);
}
