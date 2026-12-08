/* Motor comum das vinhetas: easing, logo Grupo Talks em vetor e exportação MP4 (WebCodecs H.264, sem áudio). */
(function () {
  const M = {};
  M.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  M.lerp = (a, b, k) => a + (b - a) * k;
  M.prog = (t, a, b) => M.clamp((t - a) / (b - a));
  M.eOut = (k) => 1 - Math.pow(1 - k, 3);
  M.eInOut = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  M.eBack = (k) => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  M.slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* logo oficial Grupo Talks (grupo.svg): 570.8 x 157.4 */
  M.LOGO_W = 570.834; M.LOGO_H = 157.4;
  M.PETALS = [
    'M84.305,42.153c0-23.28-18.872-42.152-42.152-42.152c-0.239,0-0.476,0.005-0.713,0.009V0.001H0V41.44h0.009C0.005,41.678,0,41.915,0,42.153c0,23.28,18.873,42.152,42.153,42.152S84.305,65.433,84.305,42.153',
    'M124.675,84.305c23.28,0,42.152-18.872,42.152-42.152c0-0.239-0.005-0.476-0.009-0.713h0.009V0h-41.439v0.009C125.15,0.005,124.913,0,124.675,0c-23.28,0-42.152,18.873-42.152,42.153S101.395,84.305,124.675,84.305',
    'M41.52,115.243c0,23.28,18.872,42.152,42.152,42.152c0.239,0,0.476-0.005,0.713-0.009v0.009h41.44v-41.439h-0.009c0.004-0.238,0.009-0.475,0.009-0.713c0-23.28-18.873-42.152-42.153-42.152S41.52,91.963,41.52,115.243'
  ].map((d) => new Path2D(d));
  M.PETAL_C = [[42.15, 42.15], [124.67, 42.15], [83.67, 115.24]];
  M.WORD = new Path2D([
    'M322.379,108.535c11.653-1.535,19.241-2.89,22.854-3.884v-4.968c0-9.665-8.4-15.537-21.318-15.537c-11.472,0-21.137,4.155-29.087,12.556l-12.104-9.214c10.117-10.839,25.022-17.253,40.83-17.253c27.37,0,41.01,12.014,41.01,36.133v56.186h-18.97v-12.376c-3.884,8.311-15.988,15.266-30.441,15.266c-21.77,0-35.139-10.659-35.139-25.925C280.014,122.809,294.105,112.51,322.379,108.535 M317.863,150.72c15.175,0,27.37-9.575,27.37-23.757v-9.665c-5.51,1.174-12.646,2.348-21.589,3.613c-15.898,2.439-23.667,7.588-23.667,17.253C299.977,145.392,306.752,150.72,317.863,150.72',
    'M376.292,35.006h19.511v127.548h-19.511z',
    'M407.621,162.554L407.621,35.006L427.043,35.006L427.043,111.698L464.891,73.036L489.642,73.036L453.419,109.168L492.531,162.554L469.497,162.554L440.862,121.453L427.043,135.274L427.043,162.554z',
    'M530.998,151.172c11.923,0,19.963-4.787,19.963-12.014c0-4.607-3.884-8.401-11.653-11.472c-2.438-0.994-8.129-2.71-16.982-5.149c-7.949-2.439-13.459-4.426-19.692-8.581c-6.233-4.156-9.756-10.299-9.756-17.976c0-15.538,15.989-25.745,38.391-25.745c16.26,0,31.525,8.762,38.481,20.325l-13.008,7.136c-6.684-8.762-15.175-13.189-25.473-13.189c-12.195,0-18.699,4.788-18.699,11.743c0,3.704,2.891,7.137,5.42,8.943c1.174,0.994,3.343,1.988,6.323,3.162c5.962,2.258,7.227,2.529,14.453,4.426c21.409,5.962,32.068,14.814,32.068,26.557c0,14.724-14.634,26.106-39.475,26.106c-18.518,0-34.145-8.22-42.184-21.228l14.091-7.407C510.402,146.385,519.616,151.172,530.998,151.172',
    'M213.002,87.94V73.035h16.079V45.846h19.331v27.189h23.938V87.94h-23.938v46.702c0,9.304,4.245,13.007,12.646,13.007h11.292v14.905h-13.821c-19.602,0-29.448-8.943-29.448-26.738V87.94H213.002z',
    'M224.807,4.033c2.532,0,4.842,0.821,6.296,2.002c1.455,1.181,2.276,2.241,2.875,3.387l-3.285,0.959c-1.438-2.054-3.063-3.422-5.886-3.422c-4.859,0-7.682,3.747-7.682,9.308c0,5.731,3.028,9.256,7.494,9.256c3.952,0,6.245-2.43,6.382-5.561c0.034-0.325,0.051-0.992,0.051-2.002h-6.69v-2.926h10.403v12.901h-2.669l-0.291-2.754c-1.455,2.206-3.867,3.302-7.272,3.302c-6.621,0-11.343-4.705-11.343-12.216C213.19,9.081,217.689,4.033,224.807,4.033',
    'M239.402,4.546H249.6c5.218,0,8.349,2.926,8.349,6.861c0,2.43-1.129,4.192-2.618,5.253c1.437,1.334,1.899,3.182,2.053,5.013c0.189,2.583,0.257,3.576,1.865,6.262h-4.26c-0.992-1.557-1.112-2.703-1.454-6.04c-0.154-2.395-0.873-3.524-4.243-3.524H243.2v9.564h-3.798V4.546z M248.915,15.77c3.217,0,5.065-1.471,5.065-4.14c0-2.721-1.763-4.107-5.116-4.107h-5.68v8.247H248.915z',
    'M262.757,4.581h3.85v14.697c0,4.192,2.19,6.245,5.612,6.245c3.559,0,5.697-2.19,5.697-6.245V4.581h3.833v14.731c0,5.817-3.234,9.171-9.53,9.171c-6.006,0-9.462-3.165-9.462-9.171V4.581z',
    'M286.78,27.935V4.581h10.06c5.287,0,8.487,2.788,8.487,7.049c0,4.329-3.354,7.032-8.418,7.032h-6.313v9.273H286.78z M296.327,15.77c3.217,0,5.048-1.471,5.048-4.14c0-2.721-1.78-4.107-5.082-4.107h-5.697v8.247H296.327z',
    'M320.026,4.033c6.707,0,11.018,4.894,11.018,12.268c0,7.409-4.362,12.182-11.018,12.182c-6.69,0-11.07-4.773-11.07-12.216C308.956,8.944,313.336,4.033,320.026,4.033 M320.026,25.523c4.363,0,7.083-3.473,7.083-9.222c0-5.663-2.617-9.342-7.083-9.342c-4.431,0-7.118,3.611-7.118,9.308S315.595,25.523,320.026,25.523'
  ].join(' '));
  /* desenha a logo com altura h, centro horizontal em cx e topo em y */
  M.drawLogo = (ctx, cx, y, h) => {
    const s = h / M.LOGO_H; ctx.save(); ctx.translate(cx - M.LOGO_W * s / 2, y); ctx.scale(s, s);
    ctx.fillStyle = '#EC1627'; M.PETALS.forEach((p) => ctx.fill(p)); ctx.fillStyle = '#fff'; ctx.fill(M.WORD); ctx.restore();
  };

  /* ---------- MP4 ---------- */
  const enc = new TextEncoder();
  const u8 = (...v) => new Uint8Array(v), u16 = (v) => u8(v >> 8 & 255, v & 255), u32 = (v) => u8(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255), zeros = (n) => new Uint8Array(n);
  function cat(parts) { let n = 0; for (const p of parts) n += p.length; const o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o; }
  const box = (type, ...parts) => { const body = cat(parts.flat()); return cat([u32(body.length + 8), enc.encode(type), body]); };
  const full = (type, ver, flags, ...parts) => box(type, u8(ver, flags >> 16 & 255, flags >> 8 & 255, flags & 255), ...parts);
  const MATRIX = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].map(u32);
  function muxMP4(v, W, H) {
    const n = v.chunks.length, durTs = n * 1000, movieDur = Math.round(durTs / 30);
    const avc1 = box('avc1', zeros(6), u16(1), zeros(16), u16(W), u16(H), u32(0x00480000), u32(0x00480000), u32(0), u16(1), zeros(32), u16(0x18), u16(0xFFFF), box('avcC', v.avcC));
    const ftyp = box('ftyp', enc.encode('isom'), u32(0x200), enc.encode('isomiso2avc1mp41'));
    const moov = (offs) => box('moov', full('mvhd', 0, 0, u32(0), u32(0), u32(1000), u32(movieDur), u32(0x00010000), u16(0x0100), zeros(10), MATRIX, zeros(24), u32(2)),
      box('trak', full('tkhd', 0, 3, u32(0), u32(0), u32(1), u32(0), u32(movieDur), zeros(8), u16(0), u16(0), u16(0), u16(0), MATRIX, u32(W * 65536), u32(H * 65536)),
        box('mdia', full('mdhd', 0, 0, u32(0), u32(0), u32(30000), u32(durTs), u16(0x55C4), u16(0)),
          full('hdlr', 0, 0, u32(0), enc.encode('vide'), zeros(12), enc.encode('VideoHandler\0')),
          box('minf', full('vmhd', 0, 1, zeros(8)), box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1))),
            box('stbl', full('stsd', 0, 0, u32(1), avc1), full('stts', 0, 0, u32(1), u32(n), u32(1000)),
              full('stss', 0, 0, u32(v.keys.length), v.keys.map((i) => u32(i + 1))),
              full('stsc', 0, 0, u32(1), u32(1), u32(1), u32(1)), full('stsz', 0, 0, u32(0), u32(n), v.chunks.map((c) => u32(c.length))),
              full('stco', 0, 0, u32(n), offs.map(u32)))))));
    const size = moov(v.chunks.map(() => 0)).length;
    const offs = []; let pos = ftyp.length + size + 8;
    for (const c of v.chunks) { offs.push(pos); pos += c.length; }
    return new Blob([ftyp, moov(offs), u32(pos - ftyp.length - size), enc.encode('mdat'), ...v.chunks], { type: 'video/mp4' });
  }
  /* renderiza quadro a quadro em `canvas` com render(t) e devolve o Blob MP4 */
  M.gerarMP4 = async ({ canvas, render, dur, fps = 30, onProgress }) => {
    if (!('VideoEncoder' in window)) throw new Error('Este navegador não exporta vídeo. Abra no Google Chrome ou no Microsoft Edge, no computador.');
    const W = canvas.width, H = canvas.height;
    let falha = null; const fail = (e) => { falha = falha || e; };
    const v = { chunks: [], keys: [], avcC: null, ts: [] };
    const ve = new VideoEncoder({ output: (ch, meta) => { if (!v.avcC && meta?.decoderConfig?.description) v.avcC = new Uint8Array(meta.decoderConfig.description); const b = new Uint8Array(ch.byteLength); ch.copyTo(b); if (ch.type === 'key') v.keys.push(v.chunks.length); v.chunks.push(b); v.ts.push(ch.timestamp); }, error: fail });
    ve.configure({ codec: 'avc1.640032', width: W, height: H, bitrate: 12e6, framerate: fps, avc: { format: 'avc' }, latencyMode: 'quality' });
    const N = Math.round(dur * fps);
    for (let i = 0; i < N && !falha; i++) {
      render(i / fps);
      const fr = new VideoFrame(canvas, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
      ve.encode(fr, { keyFrame: i % 60 === 0 }); fr.close();
      while (ve.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 2));
      if (i % 10 === 0) { onProgress && onProgress(i + 1, N); await new Promise((r) => setTimeout(r, 0)); }
    }
    await ve.flush(); ve.close(); if (falha) throw falha;
    if (!v.avcC) throw new Error('o codificador não devolveu a configuração H.264');
    if (v.ts.some((x, i) => i && x < v.ts[i - 1])) throw new Error('quadros fora de ordem');
    return muxMP4(v, W, H);
  };
  M.baixar = (blob, nome) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  window.Motor = M;
})();
