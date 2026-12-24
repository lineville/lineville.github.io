// Small WebGL2 helpers shared by the shader-only designs.
window.GL = {
  start(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    gl.getExtension('EXT_color_buffer_float'); gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
    gl.bindVertexArray(gl.createVertexArray());
    return gl;
  },
  program(gl, frag) {
    const vert = '#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}';
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;in vec2 uv;out vec4 o;\n' + frag]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p); const loc = {};
    return {
      use() { gl.useProgram(p); return this; },
      set(k, ...v) { const l = loc[k] ??= gl.getUniformLocation(p, k); if (Array.isArray(v[0])) gl[`uniform${v[0][0].length}fv`](l, v[0].flat()); else gl[`uniform${v.length}f`](l, ...v); return this; },
      tex(k, t, n) { const l = loc[k] ??= gl.getUniformLocation(p, k); gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(l, n); return this; },
      draw(target, w, h) { gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); },
    };
  },
  target(gl, w, h) {
    const t = gl.createTexture(), f = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); this.soft(gl);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t, f, w, h };
  },
  soft(gl) { for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], gl.LINEAR); for (const k of ['S', 'T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE); },
  // Words as a texture. `blur` softens them so a shader can use the edge as a slope.
  words(gl, tex, w, h, font, lines, { blur = 0, fill = .9, y = .5, lead = .86 } = {}) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    let s = 200; x.font = font.replace('$', s); const m = Math.max(...lines.map(l => x.measureText(l).width));
    s = Math.min(s * w * fill / m, h * .94 / (lines.length * lead)); x.font = font.replace('$', s);
    const b = x.measureText('H').actualBoundingBoxAscent, H = b + (lines.length - 1) * s * lead;
    lines.forEach((l, i) => x.fillText(l, w / 2, h * y - H / 2 + b + i * s * lead));
    const d = x.getImageData(0, 0, w, h).data; let a = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4];
    for (let k = 0; k < (blur ? 3 : 0); k++) for (const [n, m2, sx, sy] of [[h, w, 1, w], [w, h, w, 1]]) {
      const q = new Float32Array(a.length), r = blur;
      for (let j = 0; j < n; j++) { let v = 0; const at = i => a[j * sy + Math.max(0, Math.min(m2 - 1, i)) * sx]; for (let i = -r; i <= r; i++) v += at(i); for (let i = 0; i < m2; i++) { q[j * sy + i * sx] = v / (2 * r + 1); v += at(i + r + 1) - at(i - r); } }
      a = q;
    }
    const u = new Uint8Array(a.length); for (let i = 0; i < u.length; i++) u[i] = a[i];
    tex ??= gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, u); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); this.soft(gl);
    return tex;
  },
  rgb: h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255),
};
// Which section is on screen, as a smooth 0..n number.
window.progress = () => { const s = [...document.querySelectorAll('section')], y = scrollY, v = innerHeight; let p = 0; for (let i = 1; i < s.length; i++) p += Math.max(0, Math.min(1, (y - s[i].offsetTop + v) / v)); return p; };
// Drops resolution when frames run slow, so weak GPUs stay smooth.
window.pacer = (max, set) => { let q = max, n = 0, t = 0; return dt => { if (document.hidden || dt > .5) return; t += dt; if (++n < 40) return; const f = t / n; n = t = 0; if (f > .024 && q > .5) set(q = Math.max(.5, q * .8)); }; };
