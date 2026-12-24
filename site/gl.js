// Small WebGL2 helpers shared by the shader-only designs.
window.GL = {
  start(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) return null;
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
  rgb: h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255),
};
// Scroll position as a smooth 0..n number: n is reached when the nth [data-key] element is centred.
// Each stop holds for a while, so transitions happen between sections and not while you're reading.
window.stops = () => [...document.querySelectorAll('[data-key]')].map(e => { const r = e.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
window.along = (at, hold = .28) => { const y = scrollY + innerHeight / 2; let i = 0; while (i < at.length - 1 && y > at[i + 1]) i++; if (i >= at.length - 1 || y <= at[0]) return i;
  const t = Math.max(0, Math.min(1, ((y - at[i]) / (at[i + 1] - at[i]) - hold) / (1 - 2 * hold))); return i + t * t * (3 - 2 * t); };
// Drops resolution when frames run slow, so weak GPUs stay smooth.
window.pacer = (max, set) => { let q = max, n = 0, t = 0; return dt => { if (document.hidden || dt > .5) return; t += dt; if (++n < 40) return; const f = t / n; n = t = 0; if (f > .024 && q > .5) set(q = Math.max(.5, q * .8)); }; };
