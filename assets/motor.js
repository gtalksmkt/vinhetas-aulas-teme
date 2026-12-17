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
  M.corPetala = '#EC1627';   /* cor das pétalas; as páginas trocam para azul na versão TEP */
  M.drawLogo = (ctx, cx, y, h) => {
    const s = h / M.LOGO_H; ctx.save(); ctx.translate(cx - M.LOGO_W * s / 2, y); ctx.scale(s, s);
    ctx.fillStyle = M.corPetala; M.PETALS.forEach((p) => ctx.fill(p)); ctx.fillStyle = '#fff'; ctx.fill(M.WORD); ctx.restore();
  };

  /* ---------- MP4 ---------- */
  const enc = new TextEncoder();
  const u8 = (...v) => new Uint8Array(v), u16 = (v) => u8(v >> 8 & 255, v & 255), u32 = (v) => u8(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255), zeros = (n) => new Uint8Array(n);
  function cat(parts) { let n = 0; for (const p of parts) n += p.length; const o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o; }
  const box = (type, ...parts) => { const body = cat(parts.flat()); return cat([u32(body.length + 8), enc.encode(type), body]); };
  const full = (type, ver, flags, ...parts) => box(type, u8(ver, flags >> 16 & 255, flags >> 8 & 255, flags & 255), ...parts);
  const MATRIX = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].map(u32);
  function trak(id, kind, timescale, durTs, movieDur, sizes, offsets, delta, entry, keys, w, h) {
    const tkhd = full('tkhd', 0, 3, u32(0), u32(0), u32(id), u32(0), u32(movieDur), zeros(8), u16(0), u16(0), u16(kind === 'soun' ? 0x0100 : 0), u16(0), MATRIX, u32(w * 65536), u32(h * 65536));
    const mdhd = full('mdhd', 0, 0, u32(0), u32(0), u32(timescale), u32(durTs), u16(0x55C4), u16(0));
    const hdlr = full('hdlr', 0, 0, u32(0), enc.encode(kind), zeros(12), enc.encode(kind === 'vide' ? 'VideoHandler\0' : 'SoundHandler\0'));
    const mhd = kind === 'vide' ? full('vmhd', 0, 1, zeros(8)) : full('smhd', 0, 0, zeros(4));
    const stbl = box('stbl', full('stsd', 0, 0, u32(1), entry), full('stts', 0, 0, u32(1), u32(sizes.length), u32(delta)),
      ...(keys ? [full('stss', 0, 0, u32(keys.length), keys.map((i) => u32(i + 1)))] : []),
      full('stsc', 0, 0, u32(1), u32(1), u32(1), u32(1)), full('stsz', 0, 0, u32(0), u32(sizes.length), sizes.map(u32)), full('stco', 0, 0, u32(offsets.length), offsets.map(u32)));
    return box('trak', tkhd, box('mdia', mdhd, hdlr, box('minf', mhd, box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1))), stbl)));
  }
  /* v: vídeo H.264 a 30 fps; a: áudio AAC 48 kHz estéreo (ou null) */
  function muxMP4(v, a, W, H) {
    const avc1 = box('avc1', zeros(6), u16(1), zeros(16), u16(W), u16(H), u32(0x00480000), u32(0x00480000), u32(0), u16(1), zeros(32), u16(0x18), u16(0xFFFF), box('avcC', v.avcC));
    const vDur = v.chunks.length * 1000, aDur = a ? a.chunks.length * 1024 : 0;
    const movieDur = Math.round(Math.max(vDur / 30000, aDur / 48000) * 1000);
    let mp4a = null;
    if (a) {
      const dsi = cat([u8(0x05, a.asc.length), a.asc]), dcd = cat([u8(0x04, 13 + dsi.length, 0x40, 0x15, 0, 0, 0), u32(192000), u32(192000), dsi]), sl = u8(0x06, 1, 0x02);
      mp4a = box('mp4a', zeros(6), u16(1), zeros(8), u16(2), u16(16), u16(0), u16(0), u32(48000 * 65536), full('esds', 0, 0, u8(0x03, 3 + dcd.length + sl.length), u16(2), u8(0), dcd, sl));
    }
    const order = [...v.chunks.map((d, i) => ({ k: 'v', i, t: i / 30, d })), ...(a ? a.chunks.map((d, i) => ({ k: 'a', i, t: i * 1024 / 48000, d })) : [])]
      .sort((x, y) => x.t - y.t || (x.k === 'v' ? -1 : 1));
    const ftyp = box('ftyp', enc.encode('isom'), u32(0x200), enc.encode('isomiso2avc1mp41'));
    const moov = (vo, ao) => box('moov', full('mvhd', 0, 0, u32(0), u32(0), u32(1000), u32(movieDur), u32(0x00010000), u16(0x0100), zeros(10), MATRIX, zeros(24), u32(a ? 3 : 2)),
      trak(1, 'vide', 30000, vDur, Math.round(vDur / 30), v.chunks.map((c) => c.length), vo, 1000, avc1, v.keys, W, H),
      ...(a ? [trak(2, 'soun', 48000, aDur, Math.round(aDur / 48), a.chunks.map((c) => c.length), ao, 1024, mp4a, null, 0, 0)] : []));
    const size = moov(v.chunks.map(() => 0), a ? a.chunks.map(() => 0) : []).length;
    const vo = [], ao = []; let pos = ftyp.length + size + 8;
    for (const o of order) { (o.k === 'v' ? vo : ao)[o.i] = pos; pos += o.d.length; }
    return new Blob([ftyp, moov(vo, ao), u32(pos - ftyp.length - size), enc.encode('mdat'), ...order.map((o) => o.d)], { type: 'video/mp4' });
  }
  async function codificarAudio(buf) {
    const cfg = { codec: 'mp4a.40.2', sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 };
    if (!('AudioEncoder' in window) || !(await AudioEncoder.isConfigSupported(cfg)).supported) return null;
    let falha = null; const a = { chunks: [], asc: null };
    const ae = new AudioEncoder({ output: (ch, meta) => { if (!a.asc && meta?.decoderConfig?.description) a.asc = new Uint8Array(meta.decoderConfig.description); const b = new Uint8Array(ch.byteLength); ch.copyTo(b); a.chunks.push(b); }, error: (e) => { falha = e; } });
    ae.configure(cfg);
    const L = buf.getChannelData(0), R = buf.getChannelData(1);
    for (let s = 0; s < L.length; s += 4800) {
      const n = Math.min(4800, L.length - s), data = new Float32Array(n * 2); data.set(L.subarray(s, s + n), 0); data.set(R.subarray(s, s + n), n);
      const ad = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(s * 1e6 / 48000), data }); ae.encode(ad); ad.close();
    }
    await ae.flush(); ae.close(); if (falha) throw falha;
    if (!a.asc) a.asc = u8(0x11, 0x90);
    return a;
  }
  /* renderiza quadro a quadro em `canvas` com render(t) e devolve { blob, comSom } */
  M.gerarMP4 = async ({ canvas, render, dur, fps = 30, onProgress, onFase, audio = null }) => {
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
    onFase && onFase('Finalizando o vídeo…');
    await ve.flush(); ve.close(); if (falha) throw falha;
    if (!v.avcC) throw new Error('o codificador não devolveu a configuração H.264');
    if (v.ts.some((x, i) => i && x < v.ts[i - 1])) throw new Error('quadros fora de ordem');
    if (audio) { onFase && onFase('Codificando o som…'); await new Promise((r) => setTimeout(r, 0)); }
    const a = audio ? await codificarAudio(audio) : null;
    return { blob: muxMP4(v, a, W, H), comSom: !!a };
  };

  /* ---------- som: trilhas sintetizadas (nada de arquivo de áudio) ---------- */
  M.NOTA = (nome) => { const n = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }; const m = nome.match(/^([A-G])(#?)(\d)$/); return 440 * Math.pow(2, (n[m[1]] + (m[2] ? 1 : 0) + (m[3] - 4) * 12) / 12); };
  function Sons(ac, master, rev) {
    const sr = ac.sampleRate, noise = ac.createBuffer(1, sr * 2, sr), d = noise.getChannelData(0);
    let seed = 7; for (let i = 0; i < d.length; i++) { seed = (seed * 16807) % 2147483647; d[i] = seed / 1073741823.5 - 1; }
    const saida = (node, send = 0, pan = 0) => {
      let n = node; if (pan) { const p = ac.createStereoPanner(); p.pan.value = pan; node.connect(p); n = p; }
      n.connect(master); if (send > 0) { const g = ac.createGain(); g.gain.value = send; n.connect(g); g.connect(rev); }
    };
    const env = (t, g, atk, dur) => { const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + atk); e.gain.exponentialRampToValueAtTime(.0001, t + dur); return e; };
    const ruido = (t, dur) => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; s.start(t, (t * 0.37) % 1.5); s.stop(t + dur + .05); return s; };
    return {
      /* sino suave (parciais de sino), usado na assinatura da marca */
      sino(t, f, { g = .2, dur = 1.6, send = .45, pan = 0 } = {}) {
        [[1, 1], [2.01, .32], [3.02, .12], [4.17, .06]].forEach(([m, a]) => {
          const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
          const e = env(t, g * a, .006, dur / (m > 1 ? m * .7 : 1)); o.connect(e); saida(e, send, pan); o.start(t); o.stop(t + dur + .1);
        });
      },
      /* nota com corpo (seno + triângulo), tipo pluck */
      pluck(t, f, { g = .18, dur = .5, send = .25, pan = 0 } = {}) {
        const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 6, t); lp.frequency.exponentialRampToValueAtTime(f * 1.2, t + dur);
        const e = env(t, g, .004, dur); o.connect(lp); lp.connect(e); saida(e, send, pan); o.start(t); o.stop(t + dur + .1);
      },
      /* clique curto (papel / interface) */
      clique(t, { g = .25, f = 2600, q = 2.5, dur = .035, send = .08, pan = 0 } = {}) {
        const s = ruido(t, dur); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
        const e = env(t, g, .001, dur); s.connect(bp); bp.connect(e); saida(e, send, pan);
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * .45, t); o.frequency.exponentialRampToValueAtTime(f * .2, t + .03);
        const e2 = env(t, g * .5, .001, .04); o.connect(e2); saida(e2, 0, pan); o.start(t); o.stop(t + .06);
      },
      /* "toc" grave de algo pousando (card, livro) */
      toc(t, { g = .35, f = 160, send = .12, pan = 0 } = {}) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .05);
        const e = env(t, g, .002, .18); o.connect(e); saida(e, send, pan); o.start(t); o.stop(t + .25);
        this.clique(t, { g: g * .5, f: 1400, q: 1.2, dur: .05, send: 0, pan });
      },
      /* folha virando */
      folha(t, { g = .12, dur = .28, pan = 0 } = {}) {
        const s = ruido(t, dur); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .9;
        bp.frequency.setValueAtTime(1800, t); bp.frequency.exponentialRampToValueAtTime(5200, t + dur * .6); bp.frequency.exponentialRampToValueAtTime(2500, t + dur);
        const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + dur * .35); e.gain.linearRampToValueAtTime(0, t + dur);
        s.connect(bp); bp.connect(e); saida(e, .1, pan);
      },
      /* whoosh: ruído filtrado com varredura de frequência */
      whoosh(t, dur, f0, f1, { g = .2, send = .3, pico = .7, q = 1.4 } = {}) {
        const s = ruido(t, dur); const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
        bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
        const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + dur * pico); e.gain.linearRampToValueAtTime(0, t + dur);
        s.connect(bp); bp.connect(e); saida(e, send);
      },
      /* impacto grave (sub + ruído) */
      impacto(t, { g = .8, send = .35 } = {}) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(38, t + .45);
        const e = env(t, g, .003, 1.1); o.connect(e); saida(e, .15); o.start(t); o.stop(t + 1.2);
        const s = ruido(t, .4); const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(200, t + .3);
        const e2 = env(t, g * .45, .002, .35); s.connect(lp); lp.connect(e2); saida(e2, send);
      },
      /* pad: acorde de serras levemente desafinadas num passa-baixa, com entrada e saída lentas */
      pad(t0, t1, freqs, { g = .05, corte = 1400, atk = 1, rel = 1, send = .5 } = {}) {
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = corte; lp.Q.value = .4;
        const e = ac.createGain(); e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(g, t0 + atk); e.gain.setValueAtTime(g, Math.max(t0 + atk, t1 - rel)); e.gain.linearRampToValueAtTime(0, t1);
        lp.connect(e); saida(e, send);
        freqs.forEach((f) => [-7, 7].forEach((cents) => {
          const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cents;
          const og = ac.createGain(); og.gain.value = 1 / (freqs.length * 2); o.connect(og); og.connect(lp); o.start(t0); o.stop(t1 + .05);
        }));
      },
      /* sub grave sustentado */
      sub(t0, t1, f, { g = .12 } = {}) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        const e = ac.createGain(); e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(g, t0 + .6); e.gain.setValueAtTime(g, t1 - .8); e.gain.linearRampToValueAtTime(0, t1);
        o.connect(e); saida(e, 0); o.start(t0); o.stop(t1 + .05);
      }
    };
  }
  function impulso(ac, seg) {
    const sr = ac.sampleRate, len = Math.floor(sr * seg), b = ac.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let s = 11 + c * 7; for (let i = 0; i < len; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 1073741823.5 - 1) * Math.pow(1 - i / len, 3); } }
    return b;
  }
  /* monta a trilha inteira offline (48 kHz estéreo) chamando montar(S, dur) */
  M.criarTrilha = async (dur, montar) => {
    const sr = 48000, ac = new OfflineAudioContext(2, Math.ceil(dur * sr), sr);
    const master = ac.createGain(); master.gain.setValueAtTime(.85, 0); master.gain.setValueAtTime(.85, Math.max(0, dur - .5)); master.gain.linearRampToValueAtTime(0, dur);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 3.5; comp.attack.value = .004; comp.release.value = .22;
    master.connect(comp); comp.connect(ac.destination);
    const rev = ac.createConvolver(); rev.buffer = impulso(ac, 2.4); const rg = ac.createGain(); rg.gain.value = .5; rev.connect(rg); rg.connect(master);
    montar(Sons(ac, master, rev), dur);
    return ac.startRendering();
  };

  /* ---------- player da prévia (imagem + som sincronizados pelo relógio do áudio) ---------- */
  M.criarPlayer = ({ render, dur, trilha, onEstado }) => {
    let ac = null, src = null, tocando = false, T = 0, base = 0;
    const agora = () => ac.currentTime - base;
    function tick() { if (!tocando) return; T = agora(); if (T >= dur()) { T = dur(); parar(); } render(T); if (tocando) requestAnimationFrame(tick); }
    async function tocar() {
      if (T >= dur() - .02) T = 0;
      ac = ac || new AudioContext({ sampleRate: 48000 }); await ac.resume();
      const buf = await trilha();
      if (src) { try { src.stop(); } catch (e) {} src = null; }
      if (buf) { src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(0, T); }
      base = ac.currentTime - T; tocando = true; onEstado(true); requestAnimationFrame(tick);
    }
    function parar() { tocando = false; if (src) { try { src.stop(); } catch (e) {} src = null; } onEstado(false); }
    return { tocar, parar, get tocando() { return tocando; }, get T() { return T; }, set T(v) { T = v; } };
  };
  M.baixar = (blob, nome) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  window.Motor = M;
})();
