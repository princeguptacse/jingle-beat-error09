
(function () {
  'use strict';

 
  const THEME_ORDER = ['neon', 'candy', 'sunrise', 'royal'];
  const THEMES = {
    neon: {
      skyTop: '#0d0424', skyMid: '#2c0b5e', skyBot: '#0d1e4f',
      horizonGlow: 'rgba(255, 46, 147, 0.34)',
      auroraColor: 'rgba(47, 243, 224, 0.24)',
      auroraColor2: 'rgba(255, 46, 147, 0.2)',
      moon: 'rgba(255, 228, 94, 0.95)',
      moonHalo: 'rgba(255, 46, 147, 0.28)',
      ridgeFar: '#240b4e', ridgeNear: '#150631', tree: '#0c031e',
      runwayBg: 'rgba(18, 6, 44, 0.56)',
      railGlow: 'rgba(47, 243, 224, 0.55)',
      gridLine: 'rgba(110, 240, 255, 0.26)',
      gridBar: 'rgba(255, 46, 147, 0.36)',
      star: 'rgba(230, 245, 255,',
      orbCore: '#ffffff', orbMid: '#7cfbf0', orbGlow: 'rgba(47, 243, 224, 0.92)',
      tiles: [
        { top: '#fff28f', face: '#ffc82c', side: '#a67400', rim: '#fffce0', glow: 'rgba(255, 200, 44, 0.58)' },
        { top: '#ff8bc4', face: '#ff2e93', side: '#990b50', rim: '#ffe0ef', glow: 'rgba(255, 46, 147, 0.56)' },
        { top: '#b8ffff', face: '#2ff3e0', side: '#0b8c80', rim: '#ebffff', glow: 'rgba(47, 243, 224, 0.58)' },
        { top: '#d2b0ff', face: '#9353ff', side: '#4b1a9e', rim: '#f2e6ff', glow: 'rgba(147, 83, 255, 0.56)' },
      ],
    },
    candy: {
      skyTop: '#310945', skyMid: '#8a2378', skyBot: '#291254',
      horizonGlow: 'rgba(255, 200, 110, 0.34)',
      auroraColor: 'rgba(255, 112, 184, 0.26)',
      auroraColor2: 'rgba(94, 242, 200, 0.18)',
      moon: 'rgba(255, 232, 165, 0.96)',
      moonHalo: 'rgba(255, 130, 192, 0.3)',
      ridgeFar: '#541459', ridgeNear: '#360c42', tree: '#22062b',
      runwayBg: 'rgba(44, 10, 58, 0.52)',
      railGlow: 'rgba(255, 138, 198, 0.56)',
      gridLine: 'rgba(255, 214, 240, 0.24)',
      gridBar: 'rgba(255, 212, 102, 0.36)',
      star: 'rgba(255, 240, 250,',
      orbCore: '#fffdfd', orbMid: '#ffb8e0', orbGlow: 'rgba(255, 92, 168, 0.9)',
      tiles: [
        { top: '#ffeb99', face: '#ffc43d', side: '#a87000', rim: '#fff9df', glow: 'rgba(255, 196, 61, 0.54)' },
        { top: '#ff96c7', face: '#ff4d9b', side: '#a31756', rim: '#ffe3f0', glow: 'rgba(255, 77, 155, 0.54)' },
        { top: '#9effdf', face: '#3be3b2', side: '#0f8262', rim: '#e0fff5', glow: 'rgba(59, 227, 178, 0.54)' },
        { top: '#ffffff', face: '#f5d7fa', side: '#996ea3', rim: '#ffffff', glow: 'rgba(245, 215, 250, 0.48)' },
      ],
    },
    sunrise: {
      skyTop: '#2a0f3b', skyMid: '#b83c59', skyBot: '#f59e56',
      horizonGlow: 'rgba(255, 222, 128, 0.46)',
      auroraColor: 'rgba(255, 168, 92, 0.26)',
      auroraColor2: 'rgba(255, 92, 122, 0.2)',
      moon: 'rgba(255, 244, 196, 0.98)',
      moonHalo: 'rgba(255, 186, 86, 0.36)',
      ridgeFar: '#6e2348', ridgeNear: '#3d1233', tree: '#260a22',
      runwayBg: 'rgba(42, 12, 34, 0.54)',
      railGlow: 'rgba(255, 209, 102, 0.6)',
      gridLine: 'rgba(255, 232, 196, 0.26)',
      gridBar: 'rgba(255, 209, 102, 0.42)',
      star: 'rgba(255, 244, 220,',
      orbCore: '#fffdf7', orbMid: '#ffe08a', orbGlow: 'rgba(255, 168, 66, 0.92)',
      tiles: [
        { top: '#fff0a6', face: '#ffbe33', side: '#a36800', rim: '#fff9de', glow: 'rgba(255, 190, 51, 0.56)' },
        { top: '#ff969a', face: '#ff4952', side: '#9c1922', rim: '#ffe2e3', glow: 'rgba(255, 73, 82, 0.54)' },
        { top: '#94f5ea', face: '#22c7b8', side: '#0b7067', rim: '#e0fffb', glow: 'rgba(34, 199, 184, 0.54)' },
        { top: '#ffffff', face: '#ffe5cc', side: '#a87d5e', rim: '#ffffff', glow: 'rgba(255, 229, 204, 0.48)' },
      ],
    },
    royal: {
      skyTop: '#041f1c', skyMid: '#0d5e51', skyBot: '#1c2b12',
      horizonGlow: 'rgba(255, 210, 92, 0.34)',
      auroraColor: 'rgba(82, 240, 192, 0.22)',
      auroraColor2: 'rgba(255, 209, 82, 0.2)',
      moon: 'rgba(255, 240, 178, 0.96)',
      moonHalo: 'rgba(255, 209, 82, 0.28)',
      ridgeFar: '#0b4238', ridgeNear: '#062620', tree: '#031713',
      runwayBg: 'rgba(5, 28, 24, 0.56)',
      railGlow: 'rgba(255, 209, 82, 0.56)',
      gridLine: 'rgba(255, 234, 175, 0.22)',
      gridBar: 'rgba(255, 209, 82, 0.38)',
      star: 'rgba(255, 244, 205,',
      orbCore: '#fffef8', orbMid: '#ffe285', orbGlow: 'rgba(255, 209, 82, 0.92)',
      tiles: [
        { top: '#ffeb99', face: '#f5be36', side: '#996d08', rim: '#fff9de', glow: 'rgba(245, 190, 54, 0.58)' },
        { top: '#ff8a92', face: '#e63946', side: '#8f1721', rim: '#ffdfe1', glow: 'rgba(230, 57, 70, 0.54)' },
        { top: '#ffffff', face: '#ebf7f2', side: '#7ea396', rim: '#ffffff', glow: 'rgba(235, 247, 242, 0.48)' },
        { top: '#8fffe0', face: '#24cf9c', side: '#0b7555', rim: '#dcfff5', glow: 'rgba(36, 207, 156, 0.56)' },
      ],
    },
  };

  const LANE_X = [-0.75, -0.25, 0.25, 0.75];

  const CONFIG = {
    storageKey: 'noel_jingle_beat_v4',
    themeKey: 'noel_jingle_beat_theme_v4',
    feverThreshold: 12,
    maxMisses: 3,
    leadInSeconds: 1.5,
    maxZ: 10.8,
    zPerSecond: 3.15,
    points: { perfect: 300, great: 150, good: 75 },
    builtInTracks: [
      { id: 'sledbounce', name: 'Sled Bounce', style: 'holiday', tag: 'Holiday Funk', bpm: 122, bars: 32, level: 1, density: 'chill', speed: 2.95, rewardCode: 'NOEL15', rewardDesc: '15% off Noel & Co. cocoa boxes' },
      { id: 'frostwave', name: 'Frostwave', style: 'holiday', tag: 'Synthwave', bpm: 130, bars: 32, level: 2, density: 'groove', speed: 3.35, rewardCode: 'NOEL20', rewardDesc: '20% off Noel & Co. holiday tins' },
      { id: 'chai2am', name: 'Chai at 2AM', style: 'hindi', tag: 'Desi Lo-Fi', bpm: 96, bars: 28, level: 1, density: 'chill', speed: 2.68, rewardCode: 'NOEL20-CHAI', rewardDesc: '20% off masala chai tins' },
      { id: 'bhangra', name: 'Bhangra Rush', style: 'hindi', tag: 'Punjabi Beat', bpm: 126, bars: 32, level: 2, density: 'groove', speed: 3.28, rewardCode: 'NOEL25', rewardDesc: '25% off festive hampers' },
      { id: 'midnight', name: 'Midnight Drop', style: 'hindi', tag: 'Festival EDM', bpm: 142, bars: 36, level: 3, density: 'blitz', speed: 3.72, rewardCode: 'NOEL30', rewardDesc: '30% off signature gift box' },
    ],
    ranks: [
      { grade: 'S+', minAcc: 96, title: 'Flawless' },
      { grade: 'S',  minAcc: 90, title: 'Clean Run' },
      { grade: 'A',  minAcc: 80, title: 'Solid' },
      { grade: 'B',  minAcc: 65, title: 'Good Run' },
      { grade: 'C',  minAcc: 0,  title: 'Warmup' },
    ],
  };

  const customTracks = [];
  let activeThemeId = 'neon';

  function getAllTracks() { return CONFIG.builtInTracks.concat(customTracks); }
  function getTrackById(id) { return getAllTracks().find((t) => t.id === id) || CONFIG.builtInTracks[1]; }
  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  /* ========================================================================
     2. STORAGE — Rankings, theme & native IndexedDB custom song cache
     ======================================================================== */
  const Storage = {
    load() {
      try { const r = localStorage.getItem(CONFIG.storageKey); return r ? JSON.parse(r) : {}; }
      catch (err) { return {}; }
    },
    save(d) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(d)); } catch (err) {} },
    getTop(id) { const d = this.load(); return Array.isArray(d[id]) ? d[id].slice(0, 5) : []; },
    getBest(id) { const l = this.getTop(id); return l.length ? l[0] : null; },
    addEntry(id, entry) {
      const d = this.load();
      if (!Array.isArray(d[id])) d[id] = [];
      d[id].push(entry);
      d[id].sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
      d[id] = d[id].slice(0, 5);
      this.save(d);
    },
    clearTrack(id) { const d = this.load(); d[id] = []; this.save(d); },
    loadTheme() {
      try { const t = localStorage.getItem(CONFIG.themeKey); return THEMES[t] ? t : 'neon'; }
      catch (err) { return 'neon'; }
    },
    saveTheme(t) { try { localStorage.setItem(CONFIG.themeKey, t); } catch (err) {} },
  };

  const CustomDB = {
    dbName: 'noel_jingle_beat_songs_v4', storeName: 'songs',
    open() {
      return new Promise((resolve, reject) => {
        try {
          if (!window.indexedDB) return reject(new Error('No IndexedDB'));
          const req = indexedDB.open(this.dbName, 1);
          req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(this.storeName)) req.result.createObjectStore(this.storeName, { keyPath: 'id' }); };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        } catch (err) { reject(err); }
      });
    },
    async put(rec) {
      try {
        const db = await this.open();
        return new Promise((res) => { const tx = db.transaction(this.storeName, 'readwrite'); tx.objectStore(this.storeName).put(rec); tx.oncomplete = () => res(true); tx.onerror = () => res(false); });
      } catch (err) { return false; }
    },
    async getAll() {
      try {
        const db = await this.open();
        return new Promise((res) => { const tx = db.transaction(this.storeName, 'readonly'); const req = tx.objectStore(this.storeName).getAll(); req.onsuccess = () => res(Array.isArray(req.result) ? req.result : []); req.onerror = () => res([]); });
      } catch (err) { return []; }
    },
    async remove(id) {
      try { const db = await this.open(); db.transaction(this.storeName, 'readwrite').objectStore(this.storeName).delete(id); } catch (err) {}
    },
  };

  /* ========================================================================
     3. Web Audio Engine — Convolution Reverb, Warm Instruments & Stereo Mix
     ======================================================================== */
  const AudioEngine = {
    ctx: null, masterGain: null, fxSend: null, verbSend: null,
    noiseBuffer: null, muted: false, bufferSource: null,

    init() {
      if (!this.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return false;
        this.ctx = new Ctx();

        // Gentle mastering warmth, mud cut + punchy bus compression
        const warmShelf = this.ctx.createBiquadFilter();
        warmShelf.type = 'lowshelf';
        warmShelf.frequency.value = 160;
        warmShelf.gain.value = 2.0;

        const mudCut = this.ctx.createBiquadFilter();
        mudCut.type = 'peaking';
        mudCut.frequency.value = 340;
        mudCut.Q.value = 1.0;
        mudCut.gain.value = -2.5;

        const airCut = this.ctx.createBiquadFilter();
        airCut.type = 'highshelf';
        airCut.frequency.value = 7800;
        airCut.gain.value = -1.5;

        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -12;
        comp.knee.value = 18;
        comp.ratio.value = 2.5;
        comp.attack.value = 0.015;
        comp.release.value = 0.16;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.88;
        this.masterGain.connect(warmShelf);
        warmShelf.connect(mudCut);
        mudCut.connect(airCut);
        airCut.connect(comp);
        comp.connect(this.ctx.destination);

        // Procedural stereo velvet hall convolution reverb
        this.verbSend = this.ctx.createGain();
        this.verbSend.gain.value = 0.24;
        const convolver = this.ctx.createConvolver();
        convolver.buffer = this.createReverbIR(1.6, 3.0);
        const verbFilter = this.ctx.createBiquadFilter();
        verbFilter.type = 'lowpass';
        verbFilter.frequency.value = 3200;
        this.verbSend.connect(convolver);
        convolver.connect(verbFilter);
        verbFilter.connect(this.masterGain);

        // Subtle warm echo send (feeds into reverb for lush depth)
        this.fxSend = this.ctx.createGain();
        this.fxSend.gain.value = 0.16;
        const delay = this.ctx.createDelay(0.8);
        delay.delayTime.value = 0.28;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.28;
        const damp = this.ctx.createBiquadFilter();
        damp.type = 'lowpass';
        damp.frequency.value = 2200;
        this.fxSend.connect(delay);
        delay.connect(damp);
        damp.connect(feedback);
        feedback.connect(delay);
        damp.connect(this.masterGain);
        damp.connect(this.verbSend);

        this.noiseBuffer = this.createNoiseBuffer();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    },

    createReverbIR(duration, decay) {
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * duration);
      const ir = this.ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, decay);
          const white = (Math.random() * 2 - 1) * env;
          lp = lp * 0.65 + white * 0.35; // gentle high-freq smoothing
          d[i] = lp * 0.6;
        }
      }
      return ir;
    },

    createNoiseBuffer() {
      const len = Math.floor(this.ctx.sampleRate * 0.32);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return buf;
    },

    connectPan(node, panVal) {
      if (this.ctx.createStereoPanner) {
        const p = this.ctx.createStereoPanner();
        p.pan.value = Math.max(-1, Math.min(1, panVal || 0));
        node.connect(p);
        p.connect(this.masterGain);
        return p;
      }
      node.connect(this.masterGain);
      return node;
    },

    now() { return this.ctx ? this.ctx.currentTime : performance.now() / 1000; },

    setMuted(m) {
      this.muted = m;
      if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(m ? 0 : 0.88, this.ctx.currentTime, 0.025);
    },

    startBuffer(buf, offset) {
      this.stopBuffer();
      if (!this.ctx || !buf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.connect(this.masterGain);
      src.start(this.ctx.currentTime, Math.max(0, Math.min(offset || 0, Math.max(0, buf.duration - 0.05))));
      this.bufferSource = src;
    },

    stopBuffer() {
      if (this.bufferSource) {
        try { this.bufferSource.stop(); } catch (err) {}
        try { this.bufferSource.disconnect(); } catch (err) {}
        this.bufferSource = null;
      }
    },

    // Phone-speaker-ready punchy kick (sub sine + warm harmonic body + crisp beater click)
    playKick(t, strong) {
      if (!this.ctx) return;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(strong ? 165 : 145, t);
      o.frequency.exponentialRampToValueAtTime(60, t + 0.075);
      o.frequency.exponentialRampToValueAtTime(46, t + 0.22);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(strong ? 0.52 : 0.4, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g); g.connect(this.masterGain);
      o.start(t); o.stop(t + 0.27);

      // Upper-bass harmonic layer so laptops and phones feel the thump
      const h = this.ctx.createOscillator(), hf = this.ctx.createBiquadFilter(), hg = this.ctx.createGain();
      h.type = 'triangle';
      h.frequency.setValueAtTime(strong ? 330 : 290, t);
      h.frequency.exponentialRampToValueAtTime(120, t + 0.075);
      h.frequency.exponentialRampToValueAtTime(92, t + 0.16);
      hf.type = 'lowpass'; hf.frequency.value = 340;
      hg.gain.setValueAtTime(0.001, t);
      hg.gain.linearRampToValueAtTime(strong ? 0.14 : 0.1, t + 0.004);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      h.connect(hf); hf.connect(hg); hg.connect(this.masterGain);
      h.start(t); h.stop(t + 0.16);

      // Short crisp beater click for tight rhythm definition
      if (this.noiseBuffer) {
        const c = this.ctx.createBufferSource(), cf = this.ctx.createBiquadFilter(), cg = this.ctx.createGain();
        c.buffer = this.noiseBuffer;
        cf.type = 'bandpass'; cf.frequency.value = 1800; cf.Q.value = 1.4;
        cg.gain.setValueAtTime(0.001, t);
        cg.gain.linearRampToValueAtTime(strong ? 0.08 : 0.055, t + 0.001);
        cg.gain.exponentialRampToValueAtTime(0.001, t + 0.012);
        c.connect(cf); cf.connect(cg); cg.connect(this.masterGain);
        c.start(t); c.stop(t + 0.018);
      }
    },

    // Tight 3-tap layered clap + woody snare body
    playClap(t) {
      if (!this.ctx || !this.noiseBuffer) return;
      [0, 0.011, 0.022].forEach((off, idx) => {
        const st = t + off;
        const s = this.ctx.createBufferSource();
        s.buffer = this.noiseBuffer;
        const f = this.ctx.createBiquadFilter();
        f.type = 'bandpass'; f.frequency.value = 1750 + idx * 140; f.Q.value = 1.0;
        const g = this.ctx.createGain();
        const peak = idx === 2 ? 0.24 : 0.15;
        g.gain.setValueAtTime(0.001, st);
        g.gain.linearRampToValueAtTime(peak, st + 0.002);
        g.gain.exponentialRampToValueAtTime(0.001, st + (idx === 2 ? 0.13 : 0.032));
        s.connect(f); f.connect(g);
        this.connectPan(g, idx === 1 ? 0.08 : -0.06);
        if (idx === 2 && this.verbSend) g.connect(this.verbSend);
        s.start(st); s.stop(st + (idx === 2 ? 0.15 : 0.04));
      });

      // Short woody snare body under clap
      const b = this.ctx.createOscillator(), bg = this.ctx.createGain();
      b.type = 'triangle'; b.frequency.setValueAtTime(210, t); b.frequency.exponentialRampToValueAtTime(135, t + 0.05);
      bg.gain.setValueAtTime(0.001, t);
      bg.gain.linearRampToValueAtTime(0.11, t + 0.002);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      b.connect(bg); bg.connect(this.masterGain); b.start(t); b.stop(t + 0.07);
    },

    // Bright silky highpass hi-hat
    playHat(t, accent) {
      if (!this.ctx || !this.noiseBuffer) return;
      const s = this.ctx.createBufferSource();
      s.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = accent ? 6200 : 7200; f.Q.value = 0.7;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(accent ? 0.085 : 0.048, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.001, t + (accent ? 0.065 : 0.032));
      s.connect(f); f.connect(g);
      this.connectPan(g, accent ? 0.2 : -0.16);
      s.start(t); s.stop(t + (accent ? 0.08 : 0.045));
    },

    // Warm smooth sub + rounded triangle bass (zero buzzy saw!)
    playBass(t, midi, dur) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const sub = this.ctx.createOscillator();
      const tri = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      sub.type = 'sine'; sub.frequency.value = freq;
      tri.type = 'triangle'; tri.frequency.value = freq * 2;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(420, t);
      f.frequency.exponentialRampToValueAtTime(160, t + dur * 0.85);
      const triG = this.ctx.createGain(); triG.gain.value = 0.22;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.24, t + 0.016);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      sub.connect(f); tri.connect(triG); triG.connect(f); f.connect(g); g.connect(this.masterGain);
      sub.start(t); tri.start(t); sub.stop(t + dur + 0.05); tri.stop(t + dur + 0.05);
    },

    // Warm electric piano / Rhodes chords with gentle stereo spread
    playEPiano(t, midiNotes, dur, vol) {
      if (!this.ctx) return;
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(1450, t);
      f.frequency.exponentialRampToValueAtTime(620, t + Math.min(dur, 0.9));
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.085, t + 0.016);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      f.connect(g);
      this.connectPan(g, -0.14);
      if (this.verbSend) g.connect(this.verbSend);
      midiNotes.forEach((m, i) => {
        const freq = midiToFreq(m);
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(), og = this.ctx.createGain();
        o1.type = 'sine'; o1.frequency.value = freq;
        o2.type = 'triangle'; o2.frequency.value = freq * 2; o2.detune.value = (i % 2 === 0 ? -3 : 3);
        og.gain.value = 0.16;
        o1.connect(f); o2.connect(og); og.connect(f);
        o1.start(t); o2.start(t); o1.stop(t + dur + 0.06); o2.stop(t + dur + 0.06);
      });
    },

    // Silky velvet warm pad (pure sine + soft triangle, zero harshness)
    playPad(t, midiNotes, dur, vol) {
      if (!this.ctx) return;
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 680;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.07, t + 0.22);
      g.gain.setValueAtTime(vol || 0.07, t + Math.max(0.24, dur * 0.6));
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      f.connect(g);
      this.connectPan(g, 0.14);
      if (this.verbSend) g.connect(this.verbSend);
      midiNotes.forEach((m, i) => {
        const o = this.ctx.createOscillator();
        o.type = i % 2 === 0 ? 'sine' : 'triangle';
        o.frequency.value = midiToFreq(m);
        o.detune.value = i % 2 === 0 ? -4 : 4;
        o.connect(f); o.start(t); o.stop(t + dur + 0.08);
      });
    },

    // Warm melodic tropical/pop pluck (like soft nylon guitar / marimba)
    playPluck(t, midi, vol, pan) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o1.type = 'triangle'; o1.frequency.value = freq;
      o2.type = 'sine'; o2.frequency.value = freq * 2;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(Math.min(3400, freq * 5), t);
      f.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.4), t + 0.22);
      const g2 = this.ctx.createGain(); g2.gain.value = 0.22;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.19, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g);
      this.connectPan(g, pan || 0);
      if (this.fxSend) g.connect(this.fxSend);
      if (this.verbSend) g.connect(this.verbSend);
      o1.start(t); o2.start(t); o1.stop(t + 0.5); o2.stop(t + 0.5);
    },

    // Delicate music-box celesta bell
    playCelesta(t, midi, vol, pan) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
      const g = this.ctx.createGain(), og = this.ctx.createGain();
      o1.type = 'sine'; o1.frequency.value = freq;
      o2.type = 'sine'; o2.frequency.value = freq * 3;
      og.gain.value = 0.14;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.16, t + 0.007);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      o1.connect(g); o2.connect(og); og.connect(g);
      this.connectPan(g, pan || 0.08);
      if (this.fxSend) g.connect(this.fxSend);
      if (this.verbSend) g.connect(this.verbSend);
      o1.start(t); o2.start(t); o1.stop(t + 0.68); o2.stop(t + 0.68);
    },

    // Expressive breathy Bansuri flute with delayed vibrato
    playFlute(t, midi, dur, vol) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const d = Math.max(0.32, dur || 0.62);
      const o = this.ctx.createOscillator(), h2 = this.ctx.createOscillator();
      const h2g = this.ctx.createGain();
      const lfo = this.ctx.createOscillator(), lfoG = this.ctx.createGain();
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq * 0.985, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + 0.055);
      h2.type = 'sine'; h2.frequency.value = freq * 2; h2g.gain.value = 0.1;
      lfo.frequency.value = 5.2;
      lfoG.gain.setValueAtTime(0, t);
      lfoG.gain.linearRampToValueAtTime(freq * 0.009, t + Math.min(0.28, d * 0.5));
      lfo.connect(lfoG); lfoG.connect(o.frequency);
      f.type = 'lowpass'; f.frequency.value = Math.min(3200, freq * 3.8);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.18, t + 0.065);
      g.gain.setValueAtTime((vol || 0.18) * 0.85, t + d * 0.6);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(f); h2.connect(h2g); h2g.connect(f); f.connect(g);
      this.connectPan(g, 0.06);
      if (this.verbSend) g.connect(this.verbSend);
      if (this.fxSend) g.connect(this.fxSend);
      o.start(t); h2.start(t); lfo.start(t);
      o.stop(t + d + 0.06); h2.stop(t + d + 0.06); lfo.stop(t + d + 0.06);
    },

    // Warm paired-string Santoor (no harsh sawtooth buzz!)
    playSantoor(t, midi, vol, pan) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(Math.min(4000, freq * 6), t);
      f.frequency.exponentialRampToValueAtTime(Math.max(500, freq * 1.8), t + 0.35);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.18, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      f.connect(g);
      this.connectPan(g, pan || -0.1);
      if (this.fxSend) g.connect(this.fxSend);
      if (this.verbSend) g.connect(this.verbSend);
      [-5, 5].forEach((det) => {
        const o = this.ctx.createOscillator();
        o.type = 'triangle'; o.frequency.value = freq; o.detune.value = det;
        o.connect(f); o.start(t); o.stop(t + 0.75);
      });
    },

    // Soaring warm-filtered detuned synth lead for Synthwave & EDM drops
    playLead(t, midi, dur, vol, pan) {
      if (!this.ctx) return;
      const freq = midiToFreq(midi);
      const d = Math.max(0.14, dur || 0.34);
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      f.type = 'lowpass';
      f.Q.value = 1.6;
      f.frequency.setValueAtTime(Math.min(4800, freq * 6.5), t);
      f.frequency.exponentialRampToValueAtTime(Math.max(600, freq * 2.1), t + d * 0.75);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.14, t + 0.012);
      g.gain.setValueAtTime((vol || 0.14) * 0.82, t + d * 0.55);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      f.connect(g);
      this.connectPan(g, pan || 0);
      if (this.fxSend) g.connect(this.fxSend);
      if (this.verbSend) g.connect(this.verbSend);
      [-8, 0, 8].forEach((det, idx) => {
        const o = this.ctx.createOscillator();
        o.type = idx === 1 ? 'triangle' : 'sawtooth';
        o.frequency.value = freq;
        o.detune.value = det;
        const og = this.ctx.createGain();
        og.gain.value = idx === 1 ? 0.55 : 0.32;
        o.connect(og); og.connect(f);
        o.start(t); o.stop(t + d + 0.04);
      });
    },

    // Tight rhythmic chord stab for funky bounces & festival drop chops
    playStab(t, midiNotes, dur, vol) {
      if (!this.ctx) return;
      const d = Math.max(0.1, dur || 0.22);
      const f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(2800, t);
      f.frequency.exponentialRampToValueAtTime(520, t + d);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol || 0.095, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, t + d);
      f.connect(g); g.connect(this.masterGain);
      if (this.verbSend) g.connect(this.verbSend);
      midiNotes.forEach((m) => {
        const o = this.ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = midiToFreq(m);
        const og = this.ctx.createGain();
        og.gain.value = 0.26;
        o.connect(og); og.connect(f);
        o.start(t); o.stop(t + d + 0.03);
      });
    },

    // Smooth noise build-up riser before drops
    playRiser(t, dur, vol) {
      if (!this.ctx || !this.noiseBuffer) return;
      const d = Math.max(0.4, dur || 1.5);
      const s = this.ctx.createBufferSource();
      s.buffer = this.noiseBuffer;
      s.loop = true;
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass'; f.Q.value = 2.4;
      f.frequency.setValueAtTime(280, t);
      f.frequency.exponentialRampToValueAtTime(4200, t + d);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.1, t + d * 0.92);
      g.gain.linearRampToValueAtTime(0.001, t + d);
      s.connect(f); f.connect(g); g.connect(this.masterGain);
      if (this.verbSend) g.connect(this.verbSend);
      s.start(t); s.stop(t + d + 0.04);
    },

    // Warm Dholak / Tabla pair
    playTablaBayan(t, bent) {
      if (!this.ctx) return;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(bent ? 108 : 92, t);
      o.frequency.exponentialRampToValueAtTime(bent ? 148 : 68, t + 0.07);
      o.frequency.exponentialRampToValueAtTime(52, t + 0.25);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.42, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      o.connect(g); g.connect(this.masterGain); o.start(t); o.stop(t + 0.3);
    },

    playTablaDayan(t, pitch) {
      if (!this.ctx) return;
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'triangle';
      const p = pitch || 295;
      o.frequency.setValueAtTime(p, t);
      o.frequency.exponentialRampToValueAtTime(p * 0.94, t + 0.12);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g); this.connectPan(g, 0.14);
      if (this.verbSend) g.connect(this.verbSend);
      o.start(t); o.stop(t + 0.18);
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), ng = this.ctx.createGain();
        n.buffer = this.noiseBuffer; f.type = 'bandpass'; f.frequency.value = 3400; f.Q.value = 1.6;
        ng.gain.setValueAtTime(0.05, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
        n.connect(f); f.connect(ng); this.connectPan(ng, 0.14); n.start(t); n.stop(t + 0.055);
      }
    },

    // Juicy tactile PERFECT sparkle chord (zero sub-bass collision with the kick)
    playBounce(quality, chordMidi, combo) {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const isPerfect = quality === 'perfect';
      const isGreat = quality === 'great';
      const isFever = (combo || 0) >= CONFIG.feverThreshold;

      // 1. Crisp responsive snap transient right under the thumb
      if (this.noiseBuffer) {
        const n = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), ng = this.ctx.createGain();
        n.buffer = this.noiseBuffer;
        f.type = 'bandpass';
        f.frequency.value = isPerfect ? 2650 : (isGreat ? 1900 : 1250);
        f.Q.value = isPerfect ? 1.5 : 2.0;
        ng.gain.setValueAtTime(0.001, t);
        ng.gain.linearRampToValueAtTime(isPerfect ? 0.12 : (isGreat ? 0.065 : 0.045), t + 0.001);
        ng.gain.exponentialRampToValueAtTime(0.001, t + (isPerfect ? 0.022 : 0.016));
        n.connect(f); f.connect(ng); ng.connect(this.masterGain);
        n.start(t); n.stop(t + 0.028);
      }

      if (chordMidi) {
        // 2. Main harmony-locked chime body
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = isPerfect ? 'triangle' : 'sine';
        o.frequency.value = midiToFreq(chordMidi + 12);
        const mainVol = isPerfect ? (isFever ? 0.18 : 0.155) : (isGreat ? 0.095 : 0.06);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(mainVol, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.001, t + (isPerfect ? 0.24 : 0.14));
        o.connect(g); this.connectPan(g, -0.06);
        if (this.verbSend) g.connect(this.verbSend);
        o.start(t); o.stop(t + 0.26);

        if (isPerfect) {
          // 3. Staggered fifth shimmer + high crystal star ping (always stays in key!)
          const f5 = this.ctx.createOscillator(), g5 = this.ctx.createGain();
          f5.type = 'sine';
          f5.frequency.value = midiToFreq(chordMidi + 19);
          g5.gain.setValueAtTime(0.001, t + 0.014);
          g5.gain.linearRampToValueAtTime(isFever ? 0.13 : 0.105, t + 0.018);
          g5.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          f5.connect(g5); this.connectPan(g5, 0.12);
          if (this.verbSend) g5.connect(this.verbSend);
          f5.start(t + 0.014); f5.stop(t + 0.3);

          const lift = isFever ? 31 : 24;
          const s = this.ctx.createOscillator(), sg = this.ctx.createGain();
          s.type = 'sine';
          s.frequency.value = midiToFreq(chordMidi + lift);
          sg.gain.setValueAtTime(0.001, t + 0.026);
          sg.gain.linearRampToValueAtTime(isFever ? 0.1 : 0.08, t + 0.03);
          sg.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
          s.connect(sg); this.connectPan(sg, -0.14);
          if (this.verbSend) sg.connect(this.verbSend);
          s.start(t + 0.026); s.stop(t + 0.34);
        }
      } else if (isPerfect) {
        // Sparkling glass pop for custom MP3/WAV tracks
        const s = this.ctx.createOscillator(), sg = this.ctx.createGain();
        s.type = 'sine';
        s.frequency.setValueAtTime(isFever ? 1568 : 1318.5, t);
        s.frequency.exponentialRampToValueAtTime(isFever ? 2093 : 1568, t + 0.035);
        sg.gain.setValueAtTime(0.001, t);
        sg.gain.linearRampToValueAtTime(0.105, t + 0.003);
        sg.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        s.connect(sg); sg.connect(this.masterGain);
        if (this.verbSend) sg.connect(this.verbSend);
        s.start(t); s.stop(t + 0.21);
      }
    },

    // Subtle key-neutral wood tick on direct tap (no out-of-key laser boop)
    playTouchBeat() {
      if (!this.ctx || this.muted || !this.noiseBuffer) return;
      const t = this.ctx.currentTime;
      const n = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      n.buffer = this.noiseBuffer;
      f.type = 'bandpass'; f.frequency.value = 1350; f.Q.value = 1.8;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.001);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.018);
      n.connect(f); f.connect(g); g.connect(this.masterGain);
      n.start(t); n.stop(t + 0.024);
    },

    playMilestone() {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      [72, 76, 79].forEach((m, i) => this.playCelesta(t + i * 0.05, m, 0.09, i * 0.15 - 0.15));
    },

    // Clear unmistakable wrong/miss two-tone buzz
    playMiss() {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const o1 = this.ctx.createOscillator(), g1 = this.ctx.createGain();
      o1.type = 'sawtooth';
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 520;
      o1.frequency.setValueAtTime(195, t);
      o1.frequency.exponentialRampToValueAtTime(118, t + 0.16);
      g1.gain.setValueAtTime(0.001, t);
      g1.gain.linearRampToValueAtTime(0.16, t + 0.008);
      g1.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o1.connect(f); f.connect(g1); g1.connect(this.masterGain);
      o1.start(t); o1.stop(t + 0.24);
    },

    // Descending chord when player loses all 3 lives
    playGameOver() {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      [260, 205, 148].forEach((freq, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
        o.type = 'sawtooth';
        f.type = 'lowpass'; f.frequency.value = 620;
        o.frequency.setValueAtTime(freq, t + i * 0.13);
        o.frequency.exponentialRampToValueAtTime(freq * 0.86, t + i * 0.13 + 0.24);
        g.gain.setValueAtTime(0.001, t + i * 0.13);
        g.gain.linearRampToValueAtTime(0.14, t + i * 0.13 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.13 + 0.28);
        o.connect(f); f.connect(g); g.connect(this.masterGain);
        o.start(t + i * 0.13); o.stop(t + i * 0.13 + 0.3);
      });
    },

    playCountdownTick(isGo) {
      if (!this.ctx || this.muted) return;
      this.playCelesta(this.ctx.currentTime, isGo ? 84 : 72, isGo ? 0.15 : 0.1, 0);
    },

    playVictoryFanfare() {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      [60, 64, 67, 72, 76, 79].forEach((m, i) => this.playCelesta(t + i * 0.09, m, 0.14, (i - 2.5) * 0.14));
    },

    // Short musical hook preview when player taps a track card
    playPreview(trackId) {
      if (this.muted) return;
      if (!this.init() || !this.ctx) return;
      const t = this.ctx.currentTime + 0.01;
      if (trackId === 'sledbounce') {
        this.playCelesta(t, 76, 0.13, -0.15); this.playPluck(t + 0.13, 79, 0.14, 0.05); this.playCelesta(t + 0.26, 84, 0.14, 0.2); this.playPluck(t + 0.4, 79, 0.12, -0.1);
      } else if (trackId === 'frostwave') {
        this.playLead(t, 69, 0.24, 0.12, -0.15); this.playLead(t + 0.15, 76, 0.24, 0.12, 0.15); this.playLead(t + 0.3, 81, 0.38, 0.13, 0);
      } else if (trackId === 'chai2am') {
        this.playFlute(t, 69, 0.32, 0.13); this.playFlute(t + 0.2, 72, 0.32, 0.13); this.playEPiano(t, [53, 57, 60, 64], 0.75, 0.07);
      } else if (trackId === 'bhangra') {
        this.playSantoor(t, 74, 0.15, -0.2); this.playSantoor(t + 0.12, 77, 0.15, 0.1); this.playSantoor(t + 0.24, 79, 0.16, -0.1); this.playSantoor(t + 0.36, 82, 0.16, 0.2);
      } else if (trackId === 'midnight') {
        this.playLead(t, 76, 0.18, 0.12, -0.2); this.playLead(t + 0.12, 79, 0.18, 0.12, 0); this.playLead(t + 0.24, 83, 0.22, 0.13, 0.2); this.playLead(t + 0.38, 86, 0.32, 0.13, 0);
      } else {
        this.playCelesta(t, 72, 0.11, -0.12); this.playCelesta(t + 0.12, 76, 0.12, 0.12);
      }
    },
  };

  /* ========================================================================
     4. REAL AUDIO BEAT ANALYZER — MP3 / WAV / M4A / OGG -> 3D Tiles
     ======================================================================== */
  function analyzeAudioBuffer(buf, density) {
    const sr = buf.sampleRate;
    const ch0 = buf.getChannelData(0);
    const ch1 = buf.numberOfChannels > 1 ? buf.getChannelData(1) : null;
    const hop = Math.max(512, Math.floor(sr * 0.04));
    const n = Math.floor(ch0.length / hop);
    const rms = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0, c = 0;
      const s = i * hop, e = Math.min(ch0.length, s + hop);
      for (let j = s; j < e; j += 4) { const v = ch1 ? (ch0[j] + ch1[j]) * 0.5 : ch0[j]; sum += v * v; c++; }
      rms[i] = Math.sqrt(sum / Math.max(1, c));
    }
    const flux = new Float32Array(n);
    for (let i = 1; i < n; i++) flux[i] = Math.max(0, rms[i] - rms[i - 1]);

    const sens = density === 'chill' ? 1.5 : density === 'blitz' ? 1.18 : 1.32;
    const minGap = density === 'chill' ? 0.62 : density === 'blitz' ? 0.36 : 0.46;
    const peaks = [];
    let lastT = -1;
    for (let i = 2; i < n - 2; i++) {
      const a = Math.max(0, i - 12), b = Math.min(n, i + 13);
      let avg = 0;
      for (let j = a; j < b; j++) avg += flux[j];
      avg /= (b - a);
      if (flux[i] >= flux[i - 1] && flux[i] >= flux[i + 1] && flux[i] > avg * sens && flux[i] > 0.012) {
        const t = (i * hop) / sr;
        if (t >= 0.6 && t <= buf.duration - 0.5 && t - lastT >= minGap) { peaks.push(t); lastT = t; }
      }
    }
    if (peaks.length < 16) {
      const step = density === 'chill' ? 0.68 : density === 'blitz' ? 0.42 : 0.54;
      peaks.length = 0;
      for (let t = 0.8; t < buf.duration - 0.6; t += step) peaks.push(t);
    }
    const gaps = [];
    for (let i = 1; i < Math.min(peaks.length, 80); i++) { const d = peaks[i] - peaks[i - 1]; if (d > 0.25 && d < 1.2) gaps.push(d); }
    gaps.sort((a, b) => a - b);
    let bpm = gaps.length ? Math.round(60 / gaps[Math.floor(gaps.length / 2)]) : 120;
    while (bpm < 80) bpm *= 2;
    while (bpm > 170) bpm = Math.round(bpm / 2);

    let lane = 1;
    const tiles = peaks.map((time, idx) => {
      const delta = idx === 0 ? 0 : (Math.random() < 0.72 ? (Math.random() < 0.5 ? -1 : 1) : (Math.random() < 0.5 ? -2 : 2));
      lane = Math.max(0, Math.min(3, lane + delta));
      return { id: idx + 1, lane, laneX: LANE_X[lane], time, colorIdx: idx % 4, resolved: false, hit: false, missed: false, dip: 0 };
    });
    return { tiles, bpm, beatDur: 60 / bpm, totalDuration: buf.duration + 0.8 };
  }

  /* ========================================================================
     5. Song Arrangements — 5 Distinct Genres, Risers, Drops & Choreography
     ======================================================================== */
  function buildBuiltInChart(track) {
    const beatDur = 60 / track.bpm;
    const barDur = beatDur * 4;
    const totalDuration = CONFIG.leadInSeconds + track.bars * barDur + 1.5;
    const tiles = [];
    const audioEvents = [];

    // Every melody phrase is an exact 4-bar array of 32 eighth-notes (8 per bar, 0 = rest)
    // so melodies stay 100% locked to the chord progression in every section.
    const SONGS = {
      sledbounce: {
        // C major — bright bouncy Holiday Funk
        chords: [[60,64,67,71],[57,60,64,69],[62,65,69,72],[67,71,74,77]],
        bass: [36, 33, 38, 43],
        mel: [
          76,0,76,79, 84,0,79,76,   74,0,76,79, 76,0,0,72,
          77,0,77,76, 74,0,72,74,   79,0,74,76, 79,0,74,0,
        ],
        lanes: [1,2,3,2, 1,0,2,3, 2,1,0,1, 3,2,1,0],
        kind: 'funk',
      },
      frostwave: {
        // A minor — driving Retro Synthwave Anthem
        chords: [[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]],
        bass: [45, 41, 36, 43],
        mel: [
          81,0,76,0, 79,0,76,74,    77,0,72,0, 76,0,72,69,
          79,0,76,72, 81,0,79,76,   74,0,71,74, 79,0,76,0,
        ],
        lanes: [0,1,2,3, 3,2,1,0, 1,3,2,0, 0,2,1,3],
        kind: 'synthwave',
      },
      chai2am: {
        // F major — cozy midnight Desi Lo-Fi
        chords: [[53,57,60,64],[50,53,57,60],[55,58,62,65],[48,52,55,58]],
        bass: [41, 38, 43, 36],
        mel: [
          69,0,72,0, 74,0,72,69,    69,0,65,0, 69,0,0,0,
          70,0,74,0, 77,0,74,70,    72,0,70,69, 67,0,65,0,
        ],
        lanes: [1,1,2,3, 2,1,0,1, 2,3,2,1, 0,1,2,1],
        kind: 'lofi',
      },
      bhangra: {
        // G minor — high-energy Punjabi Dhol Rush
        chords: [[55,58,62,65],[51,55,58,62],[53,57,60,65],[50,54,57,62]],
        bass: [43, 39, 41, 38],
        mel: [
          74,0,74,77, 79,0,77,74,   82,0,79,77, 79,0,74,0,
          77,0,79,82, 81,0,79,77,   74,77,79,77, 74,0,70,0,
        ],
        lanes: [0,2,1,3, 2,0,3,1, 1,2,3,1, 0,2,3,2],
        kind: 'bhangra',
      },
      midnight: {
        // E minor — Festival Mainstage EDM Banger
        chords: [[52,55,59,64],[48,52,55,60],[50,54,57,62],[47,50,54,59]],
        bass: [40, 36, 38, 35],
        mel: [
          76,0,79,83, 86,0,83,79,   84,0,83,79, 76,0,79,83,
          81,0,83,86, 88,0,86,83,   83,81,79,76, 79,0,76,0,
        ],
        lanes: [0,3,1,2, 3,0,2,1, 0,2,3,1, 2,0,1,3],
        kind: 'edm',
      },
    };

    const song = SONGS[track.id] || SONGS.frostwave;
    let tid = 1;

    for (let bar = 0; bar < track.bars; bar++) {
      const barStart = CONFIG.leadInSeconds + bar * barDur;
      const phraseBar = bar % 4;
      const chord = song.chords[phraseBar];
      const bassNote = song.bass[phraseBar];

      // Section map for dynamic builds, massive drops & breathing room
      const isIntro = bar < 2;
      const isOutro = bar >= track.bars - 2;
      const isBuild = (bar === 6 || bar === 7) || (track.bars >= 28 && (bar === 20 || bar === 21));
      const isBridge = track.bars >= 28 && bar >= 16 && bar < 20;
      const isDrop = !isIntro && !isOutro && !isBuild && !isBridge && bar >= 8;
      const isVerse = !isIntro && !isOutro && !isBuild && !isBridge && !isDrop;

      // Riser leading straight into every drop
      if (bar === 6 || (track.bars >= 28 && bar === 20)) {
        audioEvents.push({ type: 'riser', time: barStart, dur: barDur * 1.98, vol: song.kind === 'edm' ? 0.12 : 0.085 });
      }

      // Warm foundation pad across all sections
      audioEvents.push({
        type: 'pad',
        time: barStart,
        midi: chord,
        dur: barDur * 0.96,
        vol: isDrop ? 0.055 : (isBridge ? 0.075 : 0.048),
      });

      // Style-specific rhythmic harmony, bass & drums
      if (song.kind === 'funk') {
        // Sled Bounce: syncopated Rhodes chops + bouncy slap bass + crisp holiday pop beat
        if (isIntro || isOutro || isBridge) {
          audioEvents.push({ type: 'epiano', time: barStart, midi: chord, dur: barDur * 0.9, vol: 0.09 });
        } else {
          audioEvents.push({ type: 'epiano', time: barStart, midi: chord, dur: beatDur * 0.85, vol: 0.085 });
          audioEvents.push({ type: 'epiano', time: barStart + beatDur * 1.5, midi: chord, dur: beatDur * 0.7, vol: 0.08 });
          audioEvents.push({ type: 'epiano', time: barStart + beatDur * 2.5, midi: chord, dur: beatDur * 0.9, vol: 0.075 });
          if (isDrop) audioEvents.push({ type: 'stab', time: barStart + beatDur * 3.5, midi: chord, dur: beatDur * 0.42, vol: 0.075 });
        }
        if (!isIntro) {
          audioEvents.push({ type: 'bass', time: barStart, midi: bassNote, dur: beatDur * 0.75 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 1.5, midi: bassNote + 12, dur: beatDur * 0.36 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 2, midi: bassNote, dur: beatDur * 0.75 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 3.5, midi: bassNote + 7, dur: beatDur * 0.38 });
        }
        for (let b = 0; b < 4; b++) {
          const bt = barStart + b * beatDur;
          if (!isIntro && !isOutro && !isBridge) {
            if (isDrop || b === 0 || b === 2) audioEvents.push({ type: 'kick', time: bt, strong: b === 0 || b === 2 });
            if (b === 1 || b === 3) audioEvents.push({ type: 'clap', time: bt });
          }
          if (isBuild) {
            audioEvents.push({ type: 'clap', time: bt + beatDur * 0.5 });
            if (bar === 7 || bar === 21) audioEvents.push({ type: 'clap', time: bt + beatDur * 0.25 });
          }
          audioEvents.push({ type: 'hat', time: bt, accent: false });
          if (!isIntro) audioEvents.push({ type: 'hat', time: bt + beatDur * 0.5, accent: isDrop });
        }
      } else if (song.kind === 'synthwave') {
        // Frostwave: driving 8th-note pulsing bass + lush synth stabs + punchy retro beat
        if (!isIntro) {
          for (let e = 0; e < 8; e++) {
            const et = barStart + e * beatDur * 0.5;
            if (isDrop || isVerse) {
              audioEvents.push({ type: 'bass', time: et, midi: bassNote + (e % 2 === 1 ? 12 : 0), dur: beatDur * 0.42 });
            } else if (e % 2 === 0) {
              audioEvents.push({ type: 'bass', time: et, midi: bassNote, dur: beatDur * 0.7 });
            }
          }
        }
        if (isDrop) {
          audioEvents.push({ type: 'stab', time: barStart, midi: chord, dur: beatDur * 0.55, vol: 0.08 });
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 1.5, midi: chord, dur: beatDur * 0.45, vol: 0.075 });
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 2.5, midi: chord, dur: beatDur * 0.55, vol: 0.08 });
        } else {
          audioEvents.push({ type: 'epiano', time: barStart, midi: chord, dur: barDur * 0.85, vol: 0.07 });
        }
        for (let b = 0; b < 4; b++) {
          const bt = barStart + b * beatDur;
          if (!isIntro && !isOutro) {
            if (!isBridge) audioEvents.push({ type: 'kick', time: bt, strong: true });
            if (b === 1 || b === 3) audioEvents.push({ type: 'clap', time: bt });
          }
          if (isBuild) {
            audioEvents.push({ type: 'clap', time: bt + beatDur * 0.5 });
            if ((bar === 7 || bar === 21) && b >= 2) {
              audioEvents.push({ type: 'clap', time: bt + beatDur * 0.25 });
              audioEvents.push({ type: 'clap', time: bt + beatDur * 0.75 });
            }
          }
          audioEvents.push({ type: 'hat', time: bt + beatDur * 0.5, accent: isDrop });
          if (isDrop) audioEvents.push({ type: 'hat', time: bt, accent: false });
        }
      } else if (song.kind === 'lofi') {
        // Chai at 2AM: warm swung boom-bap + jazzy maj7 Rhodes + soft bansuri mood
        audioEvents.push({ type: 'epiano', time: barStart, midi: chord, dur: beatDur * 2.6, vol: 0.095 });
        if (!isIntro) audioEvents.push({ type: 'epiano', time: barStart + beatDur * 2.5, midi: chord, dur: beatDur * 1.4, vol: 0.072 });
        if (!isIntro) {
          audioEvents.push({ type: 'bass', time: barStart, midi: bassNote, dur: beatDur * 1.7 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 2.5, midi: bassNote, dur: beatDur * 1.2 });
        }
        if (!isIntro && !isOutro) {
          audioEvents.push({ type: 'kick', time: barStart, strong: true });
          audioEvents.push({ type: 'kick', time: barStart + beatDur * 1.5, strong: false });
          if (isDrop) audioEvents.push({ type: 'kick', time: barStart + beatDur * 2.5, strong: false });
          audioEvents.push({ type: 'clap', time: barStart + beatDur * 1 });
          audioEvents.push({ type: 'clap', time: barStart + beatDur * 3 });
          audioEvents.push({ type: 'bayan', time: barStart, bent: true });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 2, pitch: 315 });
        }
        for (let b = 0; b < 4; b++) {
          const swing = beatDur * 0.56;
          audioEvents.push({ type: 'hat', time: barStart + b * beatDur, accent: false });
          if (!isIntro) audioEvents.push({ type: 'hat', time: barStart + b * beatDur + swing, accent: false });
        }
      } else if (song.kind === 'bhangra') {
        // Bhangra Rush: authentic driving Dhol chaal groove + punchy bounce kick on drops
        if (!isIntro) {
          // Dhol pattern: Dhin - na - | Dhin - ta -
          audioEvents.push({ type: 'bayan', time: barStart, bent: true });
          audioEvents.push({ type: 'dayan', time: barStart, pitch: 300 });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 0.75, pitch: 355 });
          audioEvents.push({ type: 'bayan', time: barStart + beatDur * 1, bent: false });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 1.5, pitch: 340 });
          audioEvents.push({ type: 'bayan', time: barStart + beatDur * 2, bent: true });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 2, pitch: 300 });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 2.75, pitch: 360 });
          audioEvents.push({ type: 'bayan', time: barStart + beatDur * 3, bent: false });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 3.25, pitch: 330 });
          audioEvents.push({ type: 'dayan', time: barStart + beatDur * 3.5, pitch: 360 });
        }
        if (isDrop || isVerse) {
          audioEvents.push({ type: 'kick', time: barStart, strong: true });
          audioEvents.push({ type: 'kick', time: barStart + beatDur * 2, strong: true });
          if (isDrop) {
            audioEvents.push({ type: 'kick', time: barStart + beatDur, strong: false });
            audioEvents.push({ type: 'kick', time: barStart + beatDur * 3, strong: false });
          }
          audioEvents.push({ type: 'clap', time: barStart + beatDur });
          audioEvents.push({ type: 'clap', time: barStart + beatDur * 3 });
        }
        if (isBuild) {
          for (let b = 0; b < 4; b++) {
            audioEvents.push({ type: 'dayan', time: barStart + b * beatDur, pitch: 320 + b * 22 });
            audioEvents.push({ type: 'dayan', time: barStart + (b + 0.5) * beatDur, pitch: 350 + b * 22 });
          }
        }
        if (!isIntro) {
          audioEvents.push({ type: 'bass', time: barStart, midi: bassNote, dur: beatDur * 0.65 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 0.75, midi: bassNote + 12, dur: beatDur * 0.28 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 2, midi: bassNote, dur: beatDur * 0.65 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 2.75, midi: bassNote + 7, dur: beatDur * 0.35 });
          for (let b = 0; b < 4; b++) audioEvents.push({ type: 'hat', time: barStart + (b + 0.5) * beatDur, accent: isDrop });
        }
      } else {
        // Midnight Drop: Festival EDM — sidechain chord stabs, rolling hats, build rolls & huge drops
        if (isDrop) {
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 0.5, midi: chord, dur: beatDur * 0.44, vol: 0.095 });
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 1.5, midi: chord, dur: beatDur * 0.44, vol: 0.095 });
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 2.5, midi: chord, dur: beatDur * 0.44, vol: 0.095 });
          audioEvents.push({ type: 'stab', time: barStart + beatDur * 3.5, midi: chord, dur: beatDur * 0.44, vol: 0.095 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 0.5, midi: bassNote, dur: beatDur * 0.44 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 1.5, midi: bassNote, dur: beatDur * 0.44 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 2.5, midi: bassNote, dur: beatDur * 0.44 });
          audioEvents.push({ type: 'bass', time: barStart + beatDur * 3.5, midi: bassNote + 12, dur: beatDur * 0.42 });
        } else {
          audioEvents.push({ type: 'epiano', time: barStart, midi: chord, dur: barDur * 0.85, vol: 0.07 });
          if (!isIntro) audioEvents.push({ type: 'bass', time: barStart, midi: bassNote, dur: barDur * 0.85 });
        }
        for (let b = 0; b < 4; b++) {
          const bt = barStart + b * beatDur;
          if (!isIntro && !isOutro && !isBridge && !isBuild) {
            audioEvents.push({ type: 'kick', time: bt, strong: true });
            if (b === 1 || b === 3) audioEvents.push({ type: 'clap', time: bt });
          }
          if (isBuild) {
            audioEvents.push({ type: 'kick', time: bt, strong: false });
            audioEvents.push({ type: 'clap', time: bt + beatDur * 0.5 });
            if (bar === 7 || bar === 21) {
              audioEvents.push({ type: 'clap', time: bt + beatDur * 0.25 });
              audioEvents.push({ type: 'clap', time: bt + beatDur * 0.75 });
            }
          }
          if (isDrop) {
            audioEvents.push({ type: 'hat', time: bt + beatDur * 0.5, accent: true });
            audioEvents.push({ type: 'hat', time: bt + beatDur * 0.75, accent: false });
          } else if (!isIntro) {
            audioEvents.push({ type: 'hat', time: bt + beatDur * 0.5, accent: false });
          }
        }
      }

      // Exact grid-locked melody across all 8 eighth-notes of the bar
      for (let e = 0; e < 8; e++) {
        const midi = song.mel[phraseBar * 8 + e];
        if (!midi) continue;
        const t = barStart + e * beatDur * 0.5;
        const pan = (e % 2 === 0 ? -0.16 : 0.16);
        if (song.kind === 'funk') {
          audioEvents.push({ type: 'celesta', time: t, midi, vol: isDrop ? 0.21 : 0.17, pan });
          if (isDrop) audioEvents.push({ type: 'pluck', time: t, midi: midi - 12, vol: 0.12, pan: -pan });
        } else if (song.kind === 'synthwave') {
          audioEvents.push({ type: isDrop ? 'lead' : 'pluck', time: t, midi, dur: beatDur * 0.7, vol: isDrop ? 0.15 : 0.18, pan });
          if (isDrop && e % 2 === 0) audioEvents.push({ type: 'celesta', time: t, midi: midi + 12, vol: 0.055, pan: -pan });
        } else if (song.kind === 'lofi') {
          audioEvents.push({ type: 'flute', time: t, midi, dur: beatDur * 1.45, vol: isBridge ? 0.21 : 0.17 });
          if (isDrop && e % 2 === 0) audioEvents.push({ type: 'santoor', time: t, midi: midi - 12, vol: 0.09, pan });
        } else if (song.kind === 'bhangra') {
          audioEvents.push({ type: 'santoor', time: t, midi, vol: isDrop ? 0.2 : 0.17, pan });
          if (isDrop && e % 2 === 0) audioEvents.push({ type: 'lead', time: t, midi: midi - 12, dur: beatDur * 0.45, vol: 0.09, pan: -pan });
        } else {
          audioEvents.push({ type: isDrop ? 'lead' : 'pluck', time: t, midi, dur: beatDur * 0.62, vol: isDrop ? 0.16 : 0.17, pan });
          if (isDrop && e % 2 === 0) audioEvents.push({ type: 'santoor', time: t, midi: midi - 12, vol: 0.1, pan: -pan });
        }
      }

      // Playable 3D tiles — song-specific choreography + fun half-beat groove steps on big drops
      let tileBeats;
      if (track.density === 'chill' && !isDrop) tileBeats = [0, 2];
      else if (track.density === 'blitz' && isDrop && (bar % 2 === 1)) tileBeats = [0, 1, 2, 2.5, 3];
      else if (song.kind === 'bhangra' && isDrop && (bar % 4 === 3)) tileBeats = [0, 1, 2, 2.75, 3];
      else tileBeats = [0, 1, 2, 3];

      for (let i = 0; i < tileBeats.length; i++) {
        const beatPos = tileBeats[i];
        const t = barStart + beatPos * beatDur;
        const lane = song.lanes[(tid - 1) % song.lanes.length];
        const chordTone = chord[i % chord.length];
        tiles.push({
          id: tid,
          lane,
          laneX: LANE_X[lane],
          time: t,
          colorIdx: (tid - 1) % 4,
          chordMidi: chordTone,
          resolved: false,
          hit: false,
          missed: false,
          dip: 0,
        });
        tid++;
      }
    }

    audioEvents.sort((a, b) => a.time - b.time);
    return { tiles, audioEvents, beatDur, totalDuration, isCustom: false };
  }

  function buildChartForTrack(track) {
    if (track.style === 'custom' && track.audioBuffer) {
      const a = analyzeAudioBuffer(track.audioBuffer, track.density || 'groove');
      track.bpm = a.bpm;
      return { tiles: a.tiles, audioEvents: [], beatDur: a.beatDur, totalDuration: a.totalDuration, isCustom: true, audioBuffer: track.audioBuffer };
    }
    return buildBuiltInChart(track);
  }

  /* ========================================================================
     6. Confetti Overlay (idle during gameplay so GPU stays locked at 60/120fps)
     ======================================================================== */
  const Ambient = {
    canvas: null, ctx: null, confetti: [], width: 0, height: 0, dirty: false,
    init() {
      this.canvas = document.getElementById('ambient-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },
    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.width = window.innerWidth; this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr); this.canvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    burstConfetti() {
      const cols = ['#f3c864', '#d94a4e', '#ffffff', '#5ed4cf', '#66d1a4'];
      for (let i = 0; i < 64; i++) {
        this.confetti.push({ x: this.width * (0.2 + Math.random() * 0.6), y: this.height * 0.28, vx: (Math.random() - 0.5) * 320, vy: -150 - Math.random() * 210, rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 9, w: 6 + Math.random() * 5, h: 4 + Math.random() * 4, color: cols[i % cols.length], life: 1 });
      }
      this.dirty = true;
    },
    tick(dt) {
      if (!this.ctx) return;
      if (!this.confetti.length) {
        if (this.dirty) { this.ctx.clearRect(0, 0, this.width, this.height); this.dirty = false; }
        return;
      }
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i];
        c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 320 * dt; c.rot += c.vr * dt; c.life -= dt * 0.42;
        if (c.life <= 0) { this.confetti.splice(i, 1); continue; }
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.globalAlpha = Math.min(1, c.life * 1.4); ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.restore();
      }
    },
  };

  /* ========================================================================
     7. 3D Runway Renderer & Game Loop
     ======================================================================== */
  const Engine = {
    state: 'TITLE',
    selectedTrackId: 'frostwave',
    boardTrackId: 'frostwave',
    track: null, chart: null,
    canvas: null, ctx: null,
    width: 1000, height: 700,
    horizonY: 196, hitY: 560, baseHalfW: 290, centerX: 500,

    demoTime: 0,
    orbX: -0.25, targetX: -0.25, activeLane: 1,
    orbTint: null,
    orbTrail: [],
    stars: [],
    trees: [],
    speedLines: [],
    beams: [],
    ripples: [],
    particles: [],
    embers: [],
    popups: [],
    milestoneText: '',
    milestoneLife: 0,
    missFlash: 0,
    missShake: 0,
    lastTouchLane: -1,
    outTimer: null,
    hopImpact: 0,
    camShake: 0,
    beatZoom: 0,
    comboPop: 0,

    songStartCtxTime: 0, pauseCtxTime: 0, songTime: 0, nextAudioIdx: 0,
    countdownTimer: null, lastFrameTime: 0,
    score: 0, combo: 0, maxCombo: 0, fever: false,
    counts: { perfect: 0, great: 0, good: 0, miss: 0 },
    lastResult: null, isNewBest: false,

    init() {
      this.canvas = document.getElementById('game-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.resizeCanvas();
      window.addEventListener('resize', () => this.resizeCanvas());
      this.initAtmosphere();
      this.lastFrameTime = performance.now();
      requestAnimationFrame((t) => this.loop(t));
    },

    initAtmosphere() {
      this.stars = [];
      for (let i = 0; i < 82; i++) {
        this.stars.push({ x: (Math.random() - 0.5) * 2.2, y: Math.random() * 0.96, r: 0.8 + Math.random() * 2.0, speed: 0.05 + Math.random() * 0.18, a: 0.2 + Math.random() * 0.56 });
      }
      this.trees = [];
      for (let i = 0; i < 18; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        this.trees.push({
          side,
          offset: 1.28 + Math.random() * 1.15,
          z: (i / 18) * CONFIG.maxZ,
          scale: 0.72 + Math.random() * 0.75,
        });
      }
      this.speedLines = [];
      for (let i = 0; i < 18; i++) {
        this.speedLines.push({ angle: (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.18, dist: 0.35 + Math.random() * 0.65, speed: 0.85 + Math.random() * 0.85, len: 26 + Math.random() * 48 });
      }
    },

    skyGrad: null, cachedTheme: '', cachedW: 0, cachedH: 0,

    ensureSkyCache(ctx, w, h, theme) {
      if (this.skyGrad && this.cachedTheme === activeThemeId && this.cachedW === w && this.cachedH === h) return;
      this.cachedTheme = activeThemeId; this.cachedW = w; this.cachedH = h;
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, theme.skyTop); g.addColorStop(0.36, theme.skyMid); g.addColorStop(1, theme.skyBot);
      this.skyGrad = g;
    },

    canvasLeft: 0, canvasWidth: 0,

    resizeCanvas() {
      const stage = document.getElementById('canvas-stage');
      if (!stage || !this.canvas) return;
      const rect = stage.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width || window.innerWidth));
      const h = Math.max(340, Math.floor(rect.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.canvasLeft = rect.left || 0;
      this.canvasWidth = w;
      this.width = w; this.height = h;
      this.canvas.width = Math.floor(w * dpr); this.canvas.height = Math.floor(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const isPortrait = h > w * 1.1;
      this.centerX = w / 2;
      this.horizonY = isPortrait ? h * 0.25 : h * 0.27;
      this.hitY = isPortrait ? h * 0.78 : h * 0.80;
      this.baseHalfW = isPortrait
        ? Math.min(w * 0.45, Math.max(138, h * 0.34))
        : Math.min(w * 0.45, Math.max(165, Math.min(365, h * 0.52)));
      this.skyGrad = null;
    },

    project(laneX, z) {
      const p = 1 / (1 + Math.max(-1.6, z) * 0.52);
      const zoomW = this.baseHalfW * (1 + this.beatZoom * 0.042);
      return {
        x: this.centerX + laneX * zoomW * p,
        y: this.horizonY + (this.hitY - this.horizonY) * p,
        p,
      };
    },

    resetMetrics() {
      this.score = 0; this.combo = 0; this.maxCombo = 0; this.fever = false;
      this.counts = { perfect: 0, great: 0, good: 0, miss: 0 };
      this.orbTrail = []; this.beams = []; this.ripples = []; this.particles = []; this.embers = []; this.popups = [];
      this.orbTint = null; this.milestoneLife = 0; this.missFlash = 0; this.missShake = 0; this.lastTouchLane = -1;
      this.hopImpact = 0; this.camShake = 0; this.beatZoom = 0; this.comboPop = 0;
      this.nextAudioIdx = 0; this.songTime = 0;
      if (this.chart && this.chart.tiles.length > 0) {
        this.activeLane = this.chart.tiles[0].lane;
        this.orbX = LANE_X[this.activeLane]; this.targetX = this.orbX;
      }
      UI.resetHudCache();
      UI.updateHud(0, 0, 1, 0, false, CONFIG.maxMisses);
    },

    startTrack(trackId) {
      AudioEngine.stopBuffer();
      if (this.countdownTimer) { clearTimeout(this.countdownTimer); this.countdownTimer = null; }
      if (this.outTimer) { clearTimeout(this.outTimer); this.outTimer = null; }
      AudioEngine.init();
      this.selectedTrackId = trackId || this.selectedTrackId;
      this.track = getTrackById(this.selectedTrackId);
      this.chart = buildChartForTrack(this.track);
      this.resetMetrics();

      UI.showScreen('play');
      UI.setTrackHeader(this.track);
      UI.hidePauseModal();
      this.resizeCanvas();

      const tip = document.getElementById('control-tip');
      tip.style.opacity = '1';
      setTimeout(() => { if (this.state === 'PLAYING') tip.style.opacity = '0'; }, 4000);

      this.state = 'COUNTDOWN';
      const overlay = document.getElementById('countdown-overlay');
      const numEl = document.getElementById('countdown-number');
      overlay.classList.remove('hidden');

      let count = 3;
      const step = () => {
        if (this.state !== 'COUNTDOWN') return;
        if (count > 0) {
          numEl.textContent = String(count);
          numEl.style.animation = 'none'; void numEl.offsetWidth; numEl.style.animation = '';
          AudioEngine.playCountdownTick(false); count--;
          this.countdownTimer = setTimeout(step, 480);
        } else {
          numEl.textContent = 'GO!';
          numEl.style.animation = 'none'; void numEl.offsetWidth; numEl.style.animation = '';
          AudioEngine.playCountdownTick(true);
          this.countdownTimer = setTimeout(() => {
            if (this.state !== 'COUNTDOWN') return;
            overlay.classList.add('hidden');
            this.songStartCtxTime = AudioEngine.now();
            this.songTime = 0; this.nextAudioIdx = 0;
            if (this.chart.isCustom && this.chart.audioBuffer) AudioEngine.startBuffer(this.chart.audioBuffer, 0);
            this.state = 'PLAYING';
          }, 260);
        }
      };
      step();
    },

    pause() {
      if (this.state === 'PLAYING') {
        this.state = 'PAUSED'; this.pauseCtxTime = AudioEngine.now();
        this.songTime = this.pauseCtxTime - this.songStartCtxTime;
        AudioEngine.stopBuffer(); UI.showPauseModal();
      } else if (this.state === 'COUNTDOWN') {
        if (this.countdownTimer) clearTimeout(this.countdownTimer);
        this.state = 'PAUSED';
        document.getElementById('countdown-overlay').classList.add('hidden');
        this.songStartCtxTime = AudioEngine.now(); this.pauseCtxTime = this.songStartCtxTime; this.songTime = 0;
        UI.showPauseModal();
      }
    },

    resume() {
      if (this.state !== 'PAUSED') return;
      AudioEngine.init();
      this.songStartCtxTime = AudioEngine.now() - this.songTime;
      if (this.chart && this.chart.isCustom && this.chart.audioBuffer) AudioEngine.startBuffer(this.chart.audioBuffer, this.songTime);
      this.state = 'PLAYING'; UI.hidePauseModal();
    },

    quitToMenu() {
      AudioEngine.stopBuffer();
      if (this.countdownTimer) { clearTimeout(this.countdownTimer); this.countdownTimer = null; }
      if (this.outTimer) { clearTimeout(this.outTimer); this.outTimer = null; }
      this.state = 'TITLE';
      document.getElementById('countdown-overlay').classList.add('hidden');
      UI.hidePauseModal(); UI.renderTrackGrid(); UI.showScreen('title');
    },

    setTargetByClientX(clientX) {
      const sens = this.width < 520 ? 1.15 : 1.0;
      this.targetX = Math.max(-0.88, Math.min(0.88, ((clientX - this.canvasLeft - this.centerX) / this.baseHalfW) * sens));
    },

    snapLane(laneIdx) {
      this.activeLane = Math.max(0, Math.min(3, laneIdx));
      this.targetX = LANE_X[this.activeLane];
    },

    stepLane(delta) {
      let closest = 0, bestD = Infinity;
      for (let i = 0; i < 4; i++) { const d = Math.abs(this.targetX - LANE_X[i]); if (d < bestD) { bestD = d; closest = i; } }
      this.snapLane(closest + delta);
    },

    getMultiplier() {
      const base = this.combo >= 24 ? 4 : this.combo >= 14 ? 3 : this.combo >= 6 ? 2 : 1;
      return this.fever ? Math.min(8, base * 2) : base;
    },
    getAccuracy() {
      const t = this.counts.perfect + this.counts.great + this.counts.good + this.counts.miss;
      if (!t) return 100;
      return Math.round(((this.counts.perfect + this.counts.great * 0.72 + this.counts.good * 0.4) / t) * 100);
    },
    getRank(acc) {
      for (let i = 0; i < CONFIG.ranks.length; i++) if (acc >= CONFIG.ranks[i].minAcc) return CONFIG.ranks[i];
      return CONFIG.ranks[CONFIG.ranks.length - 1];
    },

    scheduleUpcomingAudio() {
      if (!AudioEngine.ctx || !this.chart || this.chart.isCustom) return;
      const events = this.chart.audioEvents;
      while (this.nextAudioIdx < events.length) {
        const ev = events[this.nextAudioIdx];
        if (ev.time > this.songTime + 0.14) break;
        const st = this.songStartCtxTime + ev.time;
        if (st >= AudioEngine.now() - 0.04) {
          if (ev.type === 'kick') AudioEngine.playKick(st, ev.strong);
          else if (ev.type === 'clap') AudioEngine.playClap(st);
          else if (ev.type === 'hat') AudioEngine.playHat(st, ev.accent);
          else if (ev.type === 'bass') AudioEngine.playBass(st, ev.midi, ev.dur);
          else if (ev.type === 'epiano') AudioEngine.playEPiano(st, ev.midi, ev.dur, ev.vol);
          else if (ev.type === 'pad') AudioEngine.playPad(st, ev.midi, ev.dur, ev.vol);
          else if (ev.type === 'pluck') AudioEngine.playPluck(st, ev.midi, ev.vol, ev.pan);
          else if (ev.type === 'celesta') AudioEngine.playCelesta(st, ev.midi, ev.vol, ev.pan);
          else if (ev.type === 'flute') AudioEngine.playFlute(st, ev.midi, ev.dur, ev.vol);
          else if (ev.type === 'bayan') AudioEngine.playTablaBayan(st, ev.bent);
          else if (ev.type === 'dayan') AudioEngine.playTablaDayan(st, ev.pitch);
          else if (ev.type === 'santoor') AudioEngine.playSantoor(st, ev.midi, ev.vol, ev.pan);
          else if (ev.type === 'lead') AudioEngine.playLead(st, ev.midi, ev.dur, ev.vol, ev.pan);
          else if (ev.type === 'stab') AudioEngine.playStab(st, ev.midi, ev.dur, ev.vol);
          else if (ev.type === 'riser') AudioEngine.playRiser(st, ev.dur, ev.vol);
        }
        this.nextAudioIdx++;
      }
    },

    spawnSparks(sx, sy, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 75 + Math.random() * 200;
        this.particles.push({ x: sx, y: sy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 90, r: 2.5 + Math.random() * 3.4, color, diamond: i % 2 === 0, rot: Math.random() * Math.PI, life: 1 });
      }
    },

    triggerMilestone(combo) {
      const labels = { 10: '10 HIT', 20: '20 HIT', 30: '30 HIT', 50: '50 HIT' };
      if (!labels[combo]) return;
      this.milestoneText = labels[combo];
      this.milestoneLife = 1;
      AudioEngine.playMilestone();
      this.ripples.push({ laneX: 0, z: 0, color: '#f3c864', life: 1, mega: true });
      if (navigator.vibrate) try { navigator.vibrate([12, 20, 12]); } catch (e) {}
    },

    updatePlaying(dt) {
      // Smooth phase-locked clock eliminates AudioContext quantum micro-stutter
      const audioElapsed = AudioEngine.now() - this.songStartCtxTime;
      this.songTime += dt;
      const drift = audioElapsed - this.songTime;
      if (Math.abs(drift) > 0.1) this.songTime = audioElapsed;
      else this.songTime += drift * Math.min(1, dt * 8);

      this.scheduleUpcomingAudio();

      // Butter-smooth exponential damping for orb steering
      this.orbX += (this.targetX - this.orbX) * (1 - Math.exp(-32 * dt));

      const theme = THEMES[activeThemeId] || THEMES.neon;
      for (let i = 0; i < this.chart.tiles.length; i++) {
        const tile = this.chart.tiles[i];
        if (tile.dip > 0) tile.dip = Math.max(0, tile.dip - dt * 5.8);
        if (tile.resolved) continue;
        if (this.songTime >= tile.time) {
          tile.resolved = true;
          const dist = Math.abs(this.orbX - tile.laneX);
          const pos = this.project(tile.laneX, 0);
          const tc = theme.tiles[tile.colorIdx];

          if (dist <= 0.28) {
            tile.hit = true;
            tile.dip = 1;
            this.hopImpact = 1;
            this.beatZoom = 1;
            this.orbTint = tc.top;

            let q = 'good', col = '#e3f4f8';
            if (dist <= 0.13) { q = 'perfect'; col = '#f3c864'; }
            else if (dist <= 0.21) { q = 'great'; col = '#5ed4cf'; }

            this.counts[q]++;
            this.combo++;
            this.comboPop = 1;
            if (this.combo > this.maxCombo) this.maxCombo = this.combo;
            this.fever = this.combo >= CONFIG.feverThreshold;
            this.score += CONFIG.points[q] * this.getMultiplier();
            if (q === 'perfect') this.camShake = Math.max(this.camShake, 2.8);
            if (navigator.vibrate) try { navigator.vibrate(q === 'perfect' ? 14 : 8); } catch (e) {}

            AudioEngine.playBounce(q, this.chart.isCustom ? null : tile.chordMidi, this.combo);
            this.beams.push({ laneX: tile.laneX, color: tc.glow, life: 1 });
            this.ripples.push({ laneX: tile.laneX, z: 0, color: col, life: 1, mega: false });
            if (q === 'perfect') this.ripples.push({ laneX: tile.laneX, z: 0, color: tc.top, life: 0.78, mega: false });
            this.spawnSparks(pos.x, pos.y - 6, tc.top, q === 'perfect' ? 14 : 8);
            this.popups.push({ x: pos.x, y: pos.y - 50, text: q === 'perfect' ? 'PERFECT' : q.toUpperCase(), color: col, life: 1, big: q === 'perfect' });
            this.triggerMilestone(this.combo);
          } else {
            tile.missed = true;
            this.counts.miss++;
            this.combo = 0;
            this.fever = false;
            this.missFlash = 1;
            this.missShake = 8;
            this.orbTint = '#ff4d5a';
            const orbPos = this.project(this.orbX, 0);
            AudioEngine.playMiss();
            if (navigator.vibrate) try { navigator.vibrate([22, 28, 22]); } catch (e) {}
            const livesLeft = Math.max(0, CONFIG.maxMisses - this.counts.miss);
            if (livesLeft <= 0) {
              AudioEngine.stopBuffer();
              AudioEngine.playGameOver();
              if (navigator.vibrate) try { navigator.vibrate([60, 40, 90]); } catch (e) {}
              this.popups.push({ x: orbPos.x, y: orbPos.y - 58, text: 'OUT!', color: '#ff5c67', life: 1.4, big: true });
              UI.updateHud(this.score, 0, this.getMultiplier(), Math.min(100, Math.max(0, (this.songTime / this.chart.totalDuration) * 100)), false, 0);
              this.state = 'OUT';
              this.outTimer = setTimeout(() => {
                this.outTimer = null;
                if (this.state === 'OUT') this.finishTrack(true);
              }, 460);
              return;
            }
            this.popups.push({ x: orbPos.x, y: orbPos.y - 52, text: 'WRONG! (' + livesLeft + ' left)', color: '#ff5c67', life: 1, big: true });
          }
        }
      }

      const hopY = this.computeHopHeight();
      const os = this.project(this.orbX, 0);
      this.orbTrail.unshift({ x: os.x, y: os.y - Math.max(15, this.baseHalfW * 0.068) - hopY });
      if (this.orbTrail.length > 14) this.orbTrail.pop();

      // Fever golden embers
      if (this.fever && Math.random() < dt * 28) {
        this.embers.push({ x: this.centerX + (Math.random() - 0.5) * this.baseHalfW * 2, y: this.hitY + 12, vx: (Math.random() - 0.5) * 40, vy: -85 - Math.random() * 120, r: 1.6 + Math.random() * 2.6, life: 1 });
      }

      this.hopImpact = Math.max(0, this.hopImpact - dt * 5.8);
      this.camShake = Math.max(0, this.camShake - dt * 16);
      this.missShake = Math.max(0, this.missShake - dt * 28);
      this.missFlash = Math.max(0, this.missFlash - dt * 2.6);
      this.beatZoom = Math.max(0, this.beatZoom - dt * 6.5);
      this.comboPop = Math.max(0, this.comboPop - dt * 5);
      this.milestoneLife = Math.max(0, this.milestoneLife - dt * 0.72);

      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i]; s.y += s.speed * dt * (this.fever ? 1.6 : 1);
        if (s.y > 1) { s.y = 0; s.x = (Math.random() - 0.5) * 2.2; }
      }
      const treeSpeed = (this.track ? (this.track.speed || CONFIG.zPerSecond) : 2.6) * dt * (this.fever ? 1.18 : 1);
      for (let i = 0; i < this.trees.length; i++) {
        const tr = this.trees[i]; tr.z -= treeSpeed;
        if (tr.z < -0.9) { tr.z = CONFIG.maxZ + Math.random() * 0.8; tr.offset = 1.28 + Math.random() * 1.15; tr.scale = 0.72 + Math.random() * 0.75; }
      }
      for (let i = 0; i < this.speedLines.length; i++) {
        const sl = this.speedLines[i]; sl.dist += sl.speed * dt * (this.fever ? 1.6 : 0.7);
        if (sl.dist > 1.35) sl.dist = 0.25 + Math.random() * 0.25;
      }
      for (let i = this.beams.length - 1; i >= 0; i--) { this.beams[i].life -= dt * 3.1; if (this.beams[i].life <= 0) this.beams.splice(i, 1); }
      for (let i = this.ripples.length - 1; i >= 0; i--) { this.ripples[i].life -= dt * (this.ripples[i].mega ? 1.4 : 2.3); if (this.ripples[i].life <= 0) this.ripples.splice(i, 1); }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 340 * dt; p.rot += dt * 5; p.life -= dt * 1.9;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.embers.length - 1; i >= 0; i--) {
        const e = this.embers[i]; e.x += e.vx * dt; e.y += e.vy * dt; e.life -= dt * 0.85;
        if (e.life <= 0) this.embers.splice(i, 1);
      }
      for (let i = this.popups.length - 1; i >= 0; i--) { this.popups[i].y -= dt * 42; this.popups[i].life -= dt * 1.85; if (this.popups[i].life <= 0) this.popups.splice(i, 1); }

      UI.updateHud(this.score, this.combo, this.getMultiplier(), Math.min(100, Math.max(0, (this.songTime / this.chart.totalDuration) * 100)), this.fever, Math.max(0, CONFIG.maxMisses - this.counts.miss));
      if (this.songTime >= this.chart.totalDuration) this.finishTrack(false);
    },

    computeHopHeight() {
      if (!this.chart || !this.chart.tiles.length) return 0;
      const tiles = this.chart.tiles;
      let prevT = 0, nextT = tiles[0].time;
      for (let i = 0; i < tiles.length; i++) {
        if (tiles[i].time > this.songTime) {
          nextT = tiles[i].time;
          prevT = i > 0 ? tiles[i - 1].time : Math.max(0, nextT - this.chart.beatDur);
          break;
        }
        prevT = tiles[i].time;
        nextT = i < tiles.length - 1 ? tiles[i + 1].time : prevT + this.chart.beatDur;
      }
      const u = Math.max(0, Math.min(1, (this.songTime - prevT) / Math.max(0.18, nextT - prevT)));
      return 4 * u * (1 - u) * Math.min(112, Math.max(64, this.height * 0.145));
    },

    finishTrack(isOut) {
      AudioEngine.stopBuffer();
      if (this.outTimer) { clearTimeout(this.outTimer); this.outTimer = null; }
      this.state = 'RESULTS';
      const acc = this.getAccuracy();
      const rank = this.getRank(acc);
      const prevBest = Storage.getBest(this.track.id);
      this.isNewBest = !isOut && (!prevBest || this.score > prevBest.score);
      const pctDone = this.chart ? Math.min(100, Math.round((this.songTime / this.chart.totalDuration) * 100)) : 0;
      this.lastResult = {
        trackId: this.track.id,
        trackName: this.track.name,
        score: this.score,
        accuracy: acc,
        maxCombo: this.maxCombo,
        rank: isOut ? 'OUT' : rank.grade,
        rankTitle: isOut ? 'Out! (3 Misses)' : rank.title,
        isOut: Boolean(isOut),
        pctDone,
        counts: Object.assign({}, this.counts),
        rewardCode: !isOut && acc >= 80 && this.track.rewardCode ? this.track.rewardCode : null,
        rewardDesc: !isOut && acc >= 80 && this.track.rewardDesc ? this.track.rewardDesc : null,
        saved: false,
      };
      if (!isOut) {
        AudioEngine.playVictoryFanfare();
        if (acc >= 80) Ambient.burstConfetti();
      }
      UI.showResults(this.lastResult, this.isNewBest);
      UI.showScreen('results');
    },

    drawTile3D(ctx, tile, z, isNext, theme) {
      const col = theme.tiles[tile.colorIdx];
      const hw = 0.215, hz = 0.34, dip = tile.dip * 12, th = 16;
      const fL = this.project(tile.laneX - hw, z - hz);
      const fR = this.project(tile.laneX + hw, z - hz);
      const bL = this.project(tile.laneX - hw, z + hz);
      const bR = this.project(tile.laneX + hw, z + hz);

      const alpha = z > 8.2 ? Math.max(0, 1 - (z - 8.2) / 2.6) : (tile.missed ? 0.35 : 1);
      if (alpha <= 0.02) return;
      const tF = th * fL.p, tB = th * bL.p, dF = dip * fL.p, dB = dip * bL.p;

      ctx.save(); ctx.globalAlpha = alpha;
      // Soft shadow beneath floating tile
      ctx.beginPath(); ctx.moveTo(fL.x, fL.y + tF + 7 * fL.p); ctx.lineTo(fR.x, fR.y + tF + 7 * fL.p); ctx.lineTo(bR.x, bR.y + tB + 4 * bR.p); ctx.lineTo(bL.x, bL.y + tB + 4 * bR.p); ctx.closePath();
      ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();

      // Extruded front wall
      ctx.beginPath(); ctx.moveTo(fL.x, fL.y + dF); ctx.lineTo(fR.x, fR.y + dF); ctx.lineTo(fR.x, fR.y + tF + dF); ctx.lineTo(fL.x, fL.y + tF + dF); ctx.closePath();
      ctx.fillStyle = col.side; ctx.fill();

      // Side bevel facing vanishing point
      if (tile.laneX > 0.05) {
        ctx.beginPath(); ctx.moveTo(fL.x, fL.y + dF); ctx.lineTo(bL.x, bL.y + dB); ctx.lineTo(bL.x, bL.y + tB + dB); ctx.lineTo(fL.x, fL.y + tF + dF); ctx.closePath();
        ctx.fillStyle = col.side; ctx.fill();
      } else if (tile.laneX < -0.05) {
        ctx.beginPath(); ctx.moveTo(fR.x, fR.y + dF); ctx.lineTo(bR.x, bR.y + dB); ctx.lineTo(bR.x, bR.y + tB + dB); ctx.lineTo(fR.x, fR.y + tF + dF); ctx.closePath();
        ctx.fillStyle = col.side; ctx.fill();
      }

      // Crisp fast ceramic top face (zero per-tile gradient allocation or shadowBlur!)
      ctx.beginPath(); ctx.moveTo(bL.x, bL.y + dB); ctx.lineTo(bR.x, bR.y + dB); ctx.lineTo(fR.x, fR.y + dF); ctx.lineTo(fL.x, fL.y + dF); ctx.closePath();
      if (isNext) {
        ctx.save();
        ctx.globalAlpha = alpha * 0.42;
        ctx.fillStyle = col.glow;
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = tile.hit ? '#ffffff' : col.face;
      ctx.fill();

      // Lighter back half gives instant bevelled glossy depth with zero gradient cost
      const mLx = (bL.x + fL.x) * 0.5, mLy = (bL.y + dB + fL.y + dF) * 0.5;
      const mRx = (bR.x + fR.x) * 0.5, mRy = (bR.y + dB + fR.y + dF) * 0.5;
      if (!tile.hit) {
        ctx.beginPath(); ctx.moveTo(bL.x, bL.y + dB); ctx.lineTo(bR.x, bR.y + dB); ctx.lineTo(mRx, mRy); ctx.lineTo(mLx, mLy); ctx.closePath();
        ctx.fillStyle = col.top; ctx.fill();
      }

      ctx.strokeStyle = isNext ? '#ffffff' : col.rim;
      ctx.lineWidth = isNext ? Math.max(1.5, 2.2 * fL.p) : Math.max(0.7, 1.0 * fL.p);
      ctx.beginPath(); ctx.moveTo(bL.x, bL.y + dB); ctx.lineTo(bR.x, bR.y + dB); ctx.lineTo(fR.x, fR.y + dF); ctx.lineTo(fL.x, fL.y + dF); ctx.closePath();
      ctx.stroke();
      ctx.restore();
    },

    drawScenery(ctx, w, h, theme) {
      const hy = this.horizonY;
      // Radiant halo sun / moon centered slightly off-axis for depth
      const mx = this.centerX, my = hy - 4, mr = Math.max(24, Math.min(48, w * 0.042)) * (1 + this.beatZoom * 0.08);
      ctx.save();
      ctx.fillStyle = theme.moonHalo || theme.auroraColor;
      ctx.globalAlpha = 0.55 + this.beatZoom * 0.28;
      ctx.beginPath(); ctx.arc(mx, my, mr * 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.72 + this.beatZoom * 0.2;
      ctx.beginPath(); ctx.arc(mx, my, mr * 1.42, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = theme.moon;
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Dual flowing glowing sky ribbons that pulse with the beat
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, hy * 0.72);
      for (let x = 0; x <= w; x += Math.max(40, w / 16)) {
        const wave = Math.sin(x * 0.0045 + this.demoTime * 0.7) * (20 + this.beatZoom * 10) + Math.cos(x * 0.008 - this.demoTime * 0.45) * 10;
        ctx.lineTo(x, hy * 0.56 + wave);
      }
      ctx.lineTo(w, hy + 18); ctx.lineTo(0, hy + 18); ctx.closePath();
      ctx.globalAlpha = 0.85 + this.beatZoom * 0.15;
      ctx.fillStyle = theme.auroraColor; ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, hy * 0.84);
      for (let x = 0; x <= w; x += Math.max(40, w / 16)) {
        const wave = Math.cos(x * 0.0052 - this.demoTime * 0.6) * (16 + this.beatZoom * 8) + Math.sin(x * 0.009 + this.demoTime * 0.4) * 8;
        ctx.lineTo(x, hy * 0.72 + wave);
      }
      ctx.lineTo(w, hy + 20); ctx.lineTo(0, hy + 20); ctx.closePath();
      ctx.fillStyle = theme.auroraColor2 || theme.auroraColor; ctx.fill();
      ctx.restore();

      // Far mountain ridge
      ctx.fillStyle = theme.ridgeFar;
      ctx.beginPath(); ctx.moveTo(0, hy + 16);
      const peaks = [
        [0, 0.04], [0.12, -0.14], [0.24, -0.02], [0.36, -0.2], [0.5, -0.06],
        [0.64, -0.18], [0.76, -0.03], [0.89, -0.15], [1.0, 0.02],
      ];
      for (let i = 0; i < peaks.length; i++) ctx.lineTo(peaks[i][0] * w, hy + peaks[i][1] * h * 0.34);
      ctx.lineTo(w, hy + 16); ctx.closePath(); ctx.fill();

      // Near ridge
      ctx.fillStyle = theme.ridgeNear;
      ctx.beginPath(); ctx.moveTo(0, hy + 28);
      const hills = [
        [0, -0.04], [0.16, -0.09], [0.3, 0.0], [0.46, -0.07],
        [0.6, 0.01], [0.75, -0.1], [0.9, -0.03], [1.0, -0.06],
      ];
      for (let i = 0; i < hills.length; i++) ctx.lineTo(hills[i][0] * w, hy + hills[i][1] * h * 0.22 + 10);
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

      // Grounded pine silhouettes moving past along both edges
      ctx.fillStyle = theme.tree;
      for (let i = 0; i < this.trees.length; i++) {
        const tr = this.trees[i];
        if (tr.z < -0.6 || tr.z > CONFIG.maxZ) continue;
        const pos = this.project(tr.side * tr.offset, tr.z);
        const alpha = tr.z > 8.0 ? Math.max(0, 1 - (tr.z - 8.0) / 2.8) : 0.92;
        if (alpha <= 0.02) continue;
        const th = 72 * tr.scale * pos.p;
        const tw = 24 * tr.scale * pos.p;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y - th);
        ctx.lineTo(pos.x - tw * 0.72, pos.y - th * 0.44);
        ctx.lineTo(pos.x - tw * 0.35, pos.y - th * 0.46);
        ctx.lineTo(pos.x - tw, pos.y + 4 * pos.p);
        ctx.lineTo(pos.x + tw, pos.y + 4 * pos.p);
        ctx.lineTo(pos.x + tw * 0.35, pos.y - th * 0.46);
        ctx.lineTo(pos.x + tw * 0.72, pos.y - th * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    },

    render() {
      const ctx = this.ctx, w = this.width, h = this.height;
      const theme = THEMES[activeThemeId] || THEMES.neon;
      const isMenu = this.state === 'TITLE' || this.state === 'RESULTS' || this.state === 'BOARD';

      ctx.save();
      if (!isMenu && (this.camShake > 0.1 || this.missShake > 0.1)) {
        const dx = this.missShake > 0.1 ? (Math.random() - 0.5) * this.missShake * 1.4 : 0;
        const dy = this.camShake > 0.1 ? (Math.random() - 0.5) * this.camShake : 0;
        ctx.translate(dx, dy);
      }

      // Cached sky gradient (zero per-frame allocation)
      this.ensureSkyCache(ctx, w, h, theme);
      ctx.fillStyle = this.skyGrad; ctx.fillRect(0, 0, w, h);

      // Soft atmospheric horizon band (fast solid radial glow without per-pixel churn)
      ctx.save();
      ctx.globalAlpha = (this.fever && !isMenu ? 0.3 : 0.22) + this.beatZoom * 0.12;
      ctx.fillStyle = this.fever && !isMenu ? '#f3c864' : theme.auroraColor;
      ctx.beginPath();
      ctx.ellipse(this.centerX, this.horizonY + 12, w * 0.44, h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Distant snow / stars
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        ctx.beginPath(); ctx.arc(this.centerX + s.x * (w * 0.5), s.y * h * 0.62, s.r, 0, Math.PI * 2);
        ctx.fillStyle = theme.star + s.a + ')'; ctx.fill();
      }

      // Winter diorama: crescent moon, aurora ribbon, mountains & pine trees
      this.drawScenery(ctx, w, h, theme);

      // Speed lines during Fever Mode
      if (this.fever && !isMenu) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 232, 168, 0.2)';
        ctx.lineWidth = 1.5;
        const maxR = Math.max(w, h) * 0.72;
        for (let i = 0; i < this.speedLines.length; i++) {
          const sl = this.speedLines[i];
          const r1 = sl.dist * maxR, r2 = r1 + sl.len;
          ctx.beginPath();
          ctx.moveTo(this.centerX + Math.cos(sl.angle) * r1, this.horizonY + Math.sin(sl.angle) * r1 * 0.7);
          ctx.lineTo(this.centerX + Math.cos(sl.angle) * r2, this.horizonY + Math.sin(sl.angle) * r2 * 0.7);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Subtle floating combo numeral in sky during streaks
      if (!isMenu && this.combo >= 3) {
        ctx.save();
        ctx.translate(this.centerX, this.horizonY - 34);
        const s = 1 + this.comboPop * 0.14;
        ctx.scale(s, s);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '800 ' + Math.round(Math.min(54, w * 0.08)) + 'px "Avenir Next", "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = this.fever ? 'rgba(243, 200, 100, 0.42)' : 'rgba(255, 255, 255, 0.22)';
        ctx.fillText(String(this.combo), 0, 0);
        ctx.restore();
      }

      // Glossy translucent runway deck so lanes & tiles pop dramatically
      const dfL = this.project(-1, CONFIG.maxZ), dfR = this.project(1, CONFIG.maxZ);
      const dnL = this.project(-1, -1.1), dnR = this.project(1, -1.1);
      ctx.save();
      ctx.fillStyle = theme.runwayBg || 'rgba(12, 6, 28, 0.52)';
      ctx.beginPath();
      ctx.moveTo(dfL.x, dfL.y); ctx.lineTo(dfR.x, dfR.y); ctx.lineTo(dnR.x, dnR.y); ctx.lineTo(dnL.x, dnL.y);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      // Subtle active lane guide strip so thumb steering always reads cleanly
      if (!isMenu) {
        let bestLane = 0, bestDist = 99;
        for (let i = 0; i < 4; i++) {
          const d = Math.abs(this.orbX - LANE_X[i]);
          if (d < bestDist) { bestDist = d; bestLane = i; }
        }
        const x0 = -1 + bestLane * 0.5, x1 = x0 + 0.5;
        const fL = this.project(x0, CONFIG.maxZ), fR = this.project(x1, CONFIG.maxZ);
        const nL = this.project(x0, -1.1), nR = this.project(x1, -1.1);
        ctx.save();
        ctx.fillStyle = this.fever ? 'rgba(255, 224, 102, 0.14)' : 'rgba(255, 255, 255, 0.085)';
        ctx.beginPath();
        ctx.moveTo(fL.x, fL.y); ctx.lineTo(fR.x, fR.y); ctx.lineTo(nR.x, nR.y); ctx.lineTo(nL.x, nL.y);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Perspective runway lane lines + vivid beat-synced glowing outer rails
      for (let i = 0; i <= 4; i++) {
        const isEdge = i === 0 || i === 4;
        const far = this.project(-1 + i * 0.5, CONFIG.maxZ);
        const near = this.project(-1 + i * 0.5, -1.1);
        if (isEdge) {
          ctx.save();
          ctx.strokeStyle = this.fever && !isMenu ? 'rgba(255, 224, 102, 0.5)' : (theme.railGlow || theme.gridLine);
          ctx.lineWidth = 6.5 + this.beatZoom * 3.5;
          ctx.beginPath(); ctx.moveTo(far.x, far.y); ctx.lineTo(near.x, near.y); ctx.stroke();
          ctx.strokeStyle = this.fever && !isMenu ? '#ffe45e' : '#ffffff';
          ctx.globalAlpha = 0.72 + this.beatZoom * 0.25;
          ctx.lineWidth = 2 + this.beatZoom * 0.8;
          ctx.beginPath(); ctx.moveTo(far.x, far.y); ctx.lineTo(near.x, near.y); ctx.stroke();
          ctx.restore();
        } else {
          ctx.strokeStyle = theme.gridLine;
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.moveTo(far.x, far.y); ctx.lineTo(near.x, near.y); ctx.stroke();
        }
      }

      // Scrolling beat lines
      const zSpeed = this.track ? (this.track.speed || CONFIG.zPerSecond) : 2.6;
      const beatDur = isMenu ? 0.58 : (this.chart ? this.chart.beatDur : 0.5);
      const tNow = isMenu ? this.demoTime : this.songTime;
      const fb = Math.floor(Math.max(0, tNow - 0.3) / beatDur);
      const lb = Math.ceil((tNow + CONFIG.maxZ / zSpeed) / beatDur);
      ctx.strokeStyle = theme.gridBar;
      for (let b = fb; b <= lb; b++) {
        const z = (b * beatDur - tNow) * zSpeed;
        if (z < -0.8 || z > CONFIG.maxZ) continue;
        const pL = this.project(-1, z), pR = this.project(1, z);
        ctx.globalAlpha = z > 8.2 ? Math.max(0, 1 - (z - 8.2) / 2.6) * 0.42 : 0.28;
        ctx.lineWidth = b % 4 === 0 ? 1.4 : 0.9;
        ctx.beginPath(); ctx.moveTo(pL.x, pL.y); ctx.lineTo(pR.x, pR.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Hit line
      const hpL = this.project(-1, 0), hpR = this.project(1, 0);
      ctx.strokeStyle = this.fever && !isMenu ? 'rgba(243,200,100,0.52)' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(hpL.x, hpL.y); ctx.lineTo(hpR.x, hpR.y); ctx.stroke();

      // Vertical aurora light beams on tile landing
      if (!isMenu) {
        for (let i = 0; i < this.beams.length; i++) {
          const bm = this.beams[i];
          const pos = this.project(bm.laneX, 0);
          const bw = this.baseHalfW * 0.4;
          const bh = h * 0.48 * bm.life;
          const bg = ctx.createLinearGradient(0, pos.y, 0, pos.y - bh);
          bg.addColorStop(0, bm.color); bg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.save(); ctx.globalAlpha = bm.life * 0.48; ctx.fillStyle = bg;
          ctx.fillRect(pos.x - bw / 2, pos.y - bh, bw, bh); ctx.restore();
        }
      }

      // 3D Tiles back-to-front (real chart in play, gentle rolling demo on menu)
      if (isMenu) {
        const pattern = [1, 2, 3, 2, 1, 0, 1, 2];
        const visDemo = [];
        for (let b = fb; b <= lb; b++) {
          const z = (b * beatDur - tNow) * zSpeed;
          if (z > CONFIG.maxZ || z < -0.9) continue;
          const lane = pattern[Math.abs(b) % pattern.length];
          visDemo.push({ tile: { lane, laneX: LANE_X[lane], colorIdx: Math.abs(b) % 4, hit: false, missed: false, dip: 0 }, z });
        }
        visDemo.sort((a, b) => b.z - a.z);
        for (let i = 0; i < visDemo.length; i++) this.drawTile3D(ctx, visDemo[i].tile, visDemo[i].z, false, theme);
      } else if (this.chart && this.track) {
        let nextId = -1;
        for (let i = 0; i < this.chart.tiles.length; i++) { if (!this.chart.tiles[i].resolved) { nextId = this.chart.tiles[i].id; break; } }
        const vis = [];
        for (let i = 0; i < this.chart.tiles.length; i++) {
          const tile = this.chart.tiles[i];
          const z = (tile.time - this.songTime) * zSpeed;
          if (z > CONFIG.maxZ) break;
          if (z < -1.2) continue;
          vis.push({ tile, z });
        }
        vis.sort((a, b) => b.z - a.z);
        for (let i = 0; i < vis.length; i++) this.drawTile3D(ctx, vis[i].tile, vis[i].z, vis[i].tile.id === nextId, theme);
      }

      // Shockwave rings
      if (!isMenu) {
        for (let i = 0; i < this.ripples.length; i++) {
          const rp = this.ripples[i];
          const pos = this.project(rp.laneX, 0);
          const rx = rp.mega ? 60 + (1 - rp.life) * this.baseHalfW * 1.4 : 22 + (1 - rp.life) * 60;
          ctx.save(); ctx.globalAlpha = Math.max(0, rp.life * 0.72);
          ctx.beginPath(); ctx.ellipse(pos.x, pos.y, rx, rx * 0.34, 0, 0, Math.PI * 2);
          ctx.strokeStyle = rp.color; ctx.lineWidth = rp.mega ? 3.2 : 2.3; ctx.stroke(); ctx.restore();
        }

        // Fever embers
        for (let i = 0; i < this.embers.length; i++) {
          const e = this.embers[i];
          ctx.globalAlpha = Math.max(0, e.life * 0.8);
          ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fillStyle = '#f3c864'; ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Smooth tapered trail behind orb
      const baseR = Math.max(14, Math.min(23, this.baseHalfW * 0.066));
      if (!isMenu) {
        for (let i = this.orbTrail.length - 1; i >= 1; i--) {
          const t1 = this.orbTrail[i], t0 = this.orbTrail[i - 1];
          const ratio = 1 - i / this.orbTrail.length;
          ctx.beginPath();
          ctx.moveTo(t0.x, t0.y); ctx.lineTo(t1.x, t1.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = baseR * 1.25 * ratio;
          ctx.strokeStyle = this.fever
            ? 'rgba(243, 200, 100, ' + (ratio * 0.3).toFixed(2) + ')'
            : 'rgba(140, 232, 235, ' + (ratio * 0.24).toFixed(2) + ')';
          ctx.stroke();
        }
      }

      // Orb + shadow (smooth ceramic marble look)
      let drawOrbX = this.orbX, hopY = 0;
      if (isMenu) {
        const pattern = [1, 2, 3, 2, 1, 0, 1, 2];
        const bIdx = Math.floor(this.demoTime / beatDur);
        const u = (this.demoTime % beatDur) / beatDur;
        const l0 = LANE_X[pattern[Math.abs(bIdx) % pattern.length]];
        const l1 = LANE_X[pattern[Math.abs(bIdx + 1) % pattern.length]];
        drawOrbX = l0 + (l1 - l0) * u;
        hopY = 4 * u * (1 - u) * Math.min(92, Math.max(54, h * 0.12));
      } else {
        hopY = this.computeHopHeight();
      }
      const og = this.project(drawOrbX, 0);
      const sScale = Math.max(0.45, 1 - hopY / 170);
      ctx.beginPath(); ctx.ellipse(og.x, og.y + 2, baseR * 0.94 * sScale, baseR * 0.33 * sScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.fill();

      const squash = isMenu ? 1 : (1 + this.hopImpact * 0.2);
      ctx.save();
      ctx.translate(og.x, og.y - baseR - hopY);
      ctx.scale(squash, 1 / squash);
      // Fast concentric glow rings (zero GPU-stalling shadowBlur!)
      ctx.globalAlpha = this.fever && !isMenu ? 0.24 : 0.18;
      ctx.fillStyle = this.fever && !isMenu ? '#f3c864' : (this.orbTint || theme.orbGlow);
      ctx.beginPath(); ctx.arc(0, 0, baseR * 1.55, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.arc(0, 0, baseR * 1.24, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;

      ctx.beginPath(); ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.fillStyle = this.fever && !isMenu ? '#f3c864' : (this.orbTint || theme.orbMid);
      ctx.fill();
      ctx.fillStyle = theme.orbCore;
      ctx.beginPath(); ctx.arc(-baseR * 0.14, -baseR * 0.16, baseR * 0.72, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.ellipse(-baseR * 0.3, -baseR * 0.34, baseR * 0.24, baseR * 0.14, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (!isMenu) {
        // Spark shards
        for (let i = 0; i < this.particles.length; i++) {
          const p = this.particles[i];
          ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          if (p.diamond) ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
          else { ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }

        // Milestone callout (no shadowBlur!)
        if (this.milestoneLife > 0.01) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, this.milestoneLife * 1.4);
          ctx.font = '800 ' + Math.round(Math.min(26, w * 0.04)) + 'px "Avenir Next", "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          const my = this.horizonY + 38 - (1 - this.milestoneLife) * 16;
          ctx.fillText(this.milestoneText, this.centerX, my + 2);
          ctx.fillStyle = '#f3c864';
          ctx.fillText(this.milestoneText, this.centerX, my);
          ctx.restore();
        }

        // Judgment popups
        for (let i = 0; i < this.popups.length; i++) {
          const pop = this.popups[i];
          ctx.save(); ctx.globalAlpha = Math.max(0, pop.life);
          ctx.font = (pop.big ? '800 18px' : '700 13px') + ' "Avenir Next", "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillText(pop.text, pop.x, pop.y + 1.5);
          ctx.fillStyle = pop.color;
          ctx.fillText(pop.text, pop.x, pop.y);
          ctx.restore();
        }

        // Crisp red wrong-lane edge flash when player misses a tile
        if (this.missFlash > 0.01) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 72, 88, ' + (this.missFlash * 0.55).toFixed(3) + ')';
          ctx.lineWidth = Math.max(18, w * 0.045);
          ctx.strokeRect(0, 0, w, h);
          ctx.restore();
        }
      }

      ctx.restore();
    },

    loop(now) {
      const dt = Math.min(0.033, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;
      if (this.state !== 'PLAYING') {
        this.demoTime += dt;
        const speed = 1.9 * dt;
        for (let i = 0; i < this.trees.length; i++) {
          const tr = this.trees[i]; tr.z -= speed;
          if (tr.z < -0.9) { tr.z = CONFIG.maxZ + Math.random() * 0.8; tr.offset = 1.28 + Math.random() * 1.15; }
        }
        Ambient.tick(dt);
      } else {
        this.updatePlaying(dt);
      }
      this.render();
      requestAnimationFrame((t) => this.loop(t));
    },
  };

  /* ========================================================================
     8. UI & EVENTS — Track Grid, Custom Songs, Themes, Drag & Key Controls
     ======================================================================== */
  const UI = {
    previousScreen: 'title', selectedDensity: 'groove', selectedFile: null,

    applyTheme(id) {
      activeThemeId = THEMES[id] ? id : 'neon';
      document.documentElement.setAttribute('data-theme', activeThemeId);
      Storage.saveTheme(activeThemeId);
      document.querySelectorAll('.theme-swatch').forEach((b) => b.classList.toggle('selected', b.dataset.theme === activeThemeId));
    },
    showScreen(name) {
      this.previousScreen = this.getActiveScreenName() || 'title';
      document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
      const t = document.getElementById('screen-' + name); if (t) t.classList.add('active');
    },
    getActiveScreenName() { const a = document.querySelector('.screen.active'); return a ? a.id.replace('screen-', '') : 'title'; },

    renderTrackGrid() {
      const grid = document.getElementById('track-grid'); if (!grid) return; grid.innerHTML = '';
      getAllTracks().forEach((track) => {
        const card = document.createElement('div');
        card.setAttribute('role', 'radio');
        card.tabIndex = 0;
        card.setAttribute('data-style', track.style || 'holiday');
        card.className = 'track-btn' + (track.id === Engine.selectedTrackId ? ' selected' : '');
        card.setAttribute('aria-checked', String(track.id === Engine.selectedTrackId));

        const top = document.createElement('div'); top.className = 'track-top';
        const name = document.createElement('span'); name.className = 'track-name'; name.textContent = track.name;
        const bpm = document.createElement('span'); bpm.className = 'track-bpm'; bpm.textContent = track.bpm + '';
        top.appendChild(name); top.appendChild(bpm);

        const meta = document.createElement('div'); meta.className = 'track-meta';
        const leftMeta = document.createElement('span'); leftMeta.className = 'track-left-meta';
        const tag = document.createElement('span'); tag.textContent = track.tag;
        leftMeta.appendChild(tag);
        const dots = document.createElement('span'); dots.className = 'track-dots';
        dots.setAttribute('aria-label', 'Difficulty ' + (track.level || 2) + ' of 3');
        for (let d = 1; d <= 3; d++) {
          const dot = document.createElement('i');
          dot.className = d <= (track.level || 2) ? 'on' : '';
          dots.appendChild(dot);
        }
        leftMeta.appendChild(dots);
        meta.appendChild(leftMeta);
        const best = Storage.getBest(track.id);
        if (track.style === 'custom') {
          const del = document.createElement('button'); del.type = 'button'; del.className = 'btn-del-track'; del.textContent = 'Remove';
          del.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const idx = customTracks.findIndex((c) => c.id === track.id); if (idx >= 0) customTracks.splice(idx, 1);
            CustomDB.remove(track.id);
            if (Engine.selectedTrackId === track.id) Engine.selectedTrackId = 'frostwave';
            this.renderTrackGrid();
          });
          meta.appendChild(del);
        } else if (best) {
          const bt = document.createElement('span'); bt.className = 'track-best-inline'; bt.textContent = best.score.toLocaleString();
          meta.appendChild(bt);
        }

        card.appendChild(top); card.appendChild(meta);
        const pick = () => {
          Engine.selectedTrackId = track.id;
          Engine.beatZoom = 0.72;
          AudioEngine.playPreview(track.id);
          this.renderTrackGrid();
        };
        card.addEventListener('click', pick);
        card.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
        grid.appendChild(card);
      });
      const cur = getTrackById(Engine.selectedTrackId);
      const best = Storage.getBest(cur.id);
      const feat = document.getElementById('title-featured');
      if (feat) feat.setAttribute('data-style', cur.style || 'holiday');
      const featName = document.getElementById('title-track-name');
      if (featName) featName.textContent = cur.name;
      const featTag = document.getElementById('title-track-tag');
      if (featTag) featTag.textContent = cur.tag || 'Track';
      document.getElementById('title-best').textContent = best
        ? cur.bpm + ' BPM · Best ' + best.score.toLocaleString()
        : cur.bpm + ' BPM · Ready';
    },

    hudCache: { score: -1, combo: -1, mult: -1, fever: null, pct: -1, lives: -1, els: null },
    resetHudCache() {
      this.hudCache.score = -1;
      this.hudCache.combo = -1;
      this.hudCache.mult = -1;
      this.hudCache.fever = null;
      this.hudCache.pct = -1;
      this.hudCache.lives = -1;
    },
    setTrackHeader(t) { document.getElementById('hud-track-name').textContent = t.name; },
    updateHud(score, combo, mult, progress, fever, lives) {
      const c = this.hudCache;
      if (!c.els) {
        const comboEl = document.getElementById('hud-combo');
        const fillEl = document.getElementById('hud-progress');
        const livesEl = document.getElementById('hud-lives');
        c.els = {
          score: document.getElementById('hud-score'),
          comboNode: comboEl && comboEl.firstChild && comboEl.firstChild.nodeType === 3 ? comboEl.firstChild : null,
          comboEl,
          mult: document.getElementById('hud-mult'),
          fill: fillEl,
          wrap: fillEl ? fillEl.parentElement : null,
          fever: document.getElementById('fever-banner'),
          livesWrap: livesEl,
          hearts: livesEl ? livesEl.querySelectorAll('.life-heart') : [],
        };
      }
      const els = c.els;
      if (score !== c.score) {
        c.score = score;
        if (els.score) els.score.textContent = score.toLocaleString();
      }
      if (combo !== c.combo) {
        c.combo = combo;
        if (els.comboNode) els.comboNode.nodeValue = combo + ' ';
        else if (els.comboEl) {
          const tn = document.createTextNode(combo + ' ');
          els.comboEl.insertBefore(tn, els.comboEl.firstChild);
          els.comboNode = tn;
        }
      }
      if (mult !== c.mult) {
        c.mult = mult;
        if (els.mult) els.mult.textContent = mult + '×';
      }
      const pRounded = Math.round(progress * 10);
      if (pRounded !== c.pct) {
        c.pct = pRounded;
        const frac = Math.max(0, Math.min(1, progress / 100));
        if (els.fill) els.fill.style.transform = 'scaleX(' + frac.toFixed(4) + ')';
        if (els.wrap) els.wrap.setAttribute('aria-valuenow', String(Math.round(progress)));
      }
      if (fever !== c.fever) {
        c.fever = fever;
        if (els.fever) els.fever.classList.toggle('hidden', !fever);
      }
      const lv = typeof lives === 'number' ? lives : CONFIG.maxMisses;
      if (lv !== c.lives) {
        c.lives = lv;
        if (els.livesWrap) els.livesWrap.setAttribute('aria-label', lv + ' lives left');
        for (let i = 0; i < els.hearts.length; i++) {
          els.hearts[i].classList.toggle('lost', i >= lv);
        }
      }
    },
    showPauseModal() { document.getElementById('modal-pause').classList.remove('hidden'); },
    hidePauseModal() { document.getElementById('modal-pause').classList.add('hidden'); },
    openUploadModal() {
      this.selectedFile = null; document.getElementById('upload-form').reset();
      document.getElementById('file-drop-label').textContent = 'Choose MP3, WAV, M4A, or OGG';
      const st = document.getElementById('upload-status'); st.textContent = ''; st.classList.remove('error');
      document.getElementById('modal-upload').classList.remove('hidden');
    },
    closeUploadModal() { document.getElementById('modal-upload').classList.add('hidden'); },

    showResults(res, isNewBest) {
      const rankEl = document.getElementById('result-rank');
      rankEl.textContent = res.rank;
      if (rankEl.parentElement) rankEl.parentElement.classList.toggle('is-out', Boolean(res.isOut));
      document.getElementById('result-title').textContent = res.rankTitle;
      document.getElementById('result-track-meta').textContent = res.isOut
        ? res.trackName + ' · Stopped at ' + (res.pctDone || 0) + '%'
        : res.trackName;
      const playAgainBtn = document.getElementById('btn-play-again');
      if (playAgainBtn) playAgainBtn.textContent = res.isOut ? 'Try again' : 'Play again';
      document.getElementById('result-score').textContent = res.score.toLocaleString();
      document.getElementById('result-acc').textContent = res.accuracy + '%';
      document.getElementById('result-combo').textContent = String(res.maxCombo);
      document.getElementById('count-perfect').textContent = String(res.counts.perfect);
      document.getElementById('count-great').textContent = String(res.counts.great);
      document.getElementById('count-good').textContent = String(res.counts.good);
      document.getElementById('count-miss').textContent = String(res.counts.miss);
      document.getElementById('result-best-note').classList.toggle('hidden', !isNewBest);
      const tot = Math.max(1, res.counts.perfect + res.counts.great + res.counts.good + res.counts.miss);
      document.getElementById('bar-perfect').style.width = ((res.counts.perfect / tot) * 100).toFixed(1) + '%';
      document.getElementById('bar-great').style.width = ((res.counts.great / tot) * 100).toFixed(1) + '%';
      document.getElementById('bar-good').style.width = ((res.counts.good / tot) * 100).toFixed(1) + '%';
      document.getElementById('bar-miss').style.width = ((res.counts.miss / tot) * 100).toFixed(1) + '%';
      const rb = document.getElementById('reward-box');
      if (res.rewardCode) {
        rb.classList.remove('hidden');
        document.getElementById('reward-code-text').textContent = res.rewardCode;
        document.getElementById('reward-desc').textContent = res.rewardDesc || 'Unlocked offer code';
      } else { rb.classList.add('hidden'); }
      document.getElementById('save-status').textContent = '';
      const sb = document.getElementById('btn-save-score'); sb.disabled = false; sb.textContent = 'Save';
    },

    renderBoard(trackId) {
      Engine.boardTrackId = trackId;
      const tabs = document.getElementById('board-tabs'); tabs.innerHTML = '';
      getAllTracks().forEach((tr) => {
        const b = document.createElement('button'); b.type = 'button';
        b.className = 'board-tab' + (tr.id === trackId ? ' selected' : '');
        b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(tr.id === trackId));
        b.textContent = tr.name; b.addEventListener('click', () => this.renderBoard(tr.id));
        tabs.appendChild(b);
      });
      const list = document.getElementById('board-list'); list.innerHTML = '';
      const entries = Storage.getTop(trackId);
      if (!entries.length) {
        const e = document.createElement('div'); e.className = 'board-empty'; e.textContent = 'No scores saved on ' + getTrackById(trackId).name + ' yet.';
        list.appendChild(e); return;
      }
      entries.forEach((entry, idx) => {
        const row = document.createElement('div'); row.className = 'board-row'; row.setAttribute('role', 'listitem');
        const pos = document.createElement('span'); pos.className = 'board-pos'; pos.textContent = '#' + (idx + 1);
        const nw = document.createElement('div'); nw.className = 'board-name'; nw.textContent = entry.name;
        const sub = document.createElement('span'); sub.className = 'board-sub'; sub.textContent = entry.accuracy + '% acc · ' + entry.maxCombo + ' streak';
        nw.appendChild(sub);
        const rk = document.createElement('span'); rk.className = 'board-rank-badge'; rk.textContent = entry.rank;
        const sc = document.createElement('span'); sc.className = 'board-score'; sc.textContent = entry.score.toLocaleString();
        row.appendChild(pos); row.appendChild(nw); row.appendChild(rk); row.appendChild(sc);
        list.appendChild(row);
      });
    },

    copyText(text, done) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);
      else done();
    },

    async restoreCustomTracks() {
      const saved = await CustomDB.getAll();
      if (!saved.length) return;
      AudioEngine.init();
      for (let i = 0; i < saved.length; i++) {
        const rec = saved[i];
        try {
          const decoded = await AudioEngine.ctx.decodeAudioData(rec.data.slice(0));
          customTracks.push({ id: rec.id, name: rec.name, style: 'custom', tag: 'Custom', bpm: rec.bpm || 120, level: rec.level || 2, speed: rec.speed || 3.1, density: rec.density || 'groove', audioBuffer: decoded });
        } catch (err) {}
      }
      this.renderTrackGrid();
    },

    bindEvents() {
      document.querySelectorAll('.theme-swatch').forEach((b) => b.addEventListener('click', () => this.applyTheme(b.dataset.theme)));
      document.getElementById('btn-cycle-theme').addEventListener('click', () => this.applyTheme(THEME_ORDER[(THEME_ORDER.indexOf(activeThemeId) + 1) % THEME_ORDER.length]));
      document.getElementById('btn-open-upload').addEventListener('click', () => this.openUploadModal());
      document.getElementById('btn-close-upload').addEventListener('click', () => this.closeUploadModal());
      document.getElementById('btn-cancel-upload').addEventListener('click', () => this.closeUploadModal());

      const fi = document.getElementById('song-file-input'), dz = document.getElementById('file-drop-zone'), ti = document.getElementById('song-title-input');
      const pickFile = (f) => {
        if (!f) return; this.selectedFile = f; document.getElementById('file-drop-label').textContent = f.name;
        if (!ti.value.trim()) ti.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 26);
      };
      fi.addEventListener('change', (e) => pickFile(e.target.files[0]));
      dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('drag'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('drag'));
      dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('drag'); if (e.dataTransfer && e.dataTransfer.files[0]) pickFile(e.dataTransfer.files[0]); });

      document.querySelectorAll('.density-btn').forEach((btn) => btn.addEventListener('click', () => {
        this.selectedDensity = btn.dataset.density;
        document.querySelectorAll('.density-btn').forEach((b) => { b.classList.toggle('selected', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      }));

      document.getElementById('upload-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const st = document.getElementById('upload-status'), btn = document.getElementById('btn-analyze-song'); st.classList.remove('error');
        if (!this.selectedFile) { st.textContent = 'Pick an MP3, WAV, M4A, or OGG file first.'; st.classList.add('error'); return; }
        btn.disabled = true; btn.textContent = 'Reading...'; st.textContent = 'Finding beats...';
        try {
          AudioEngine.init();
          const raw = await this.selectedFile.arrayBuffer();
          const decoded = await AudioEngine.ctx.decodeAudioData(raw.slice(0));
          const a = analyzeAudioBuffer(decoded, this.selectedDensity);
          const id = 'custom_' + Date.now();
          const name = (ti.value.trim() || this.selectedFile.name.replace(/\.[^.]+$/, '')).slice(0, 28);
          const level = this.selectedDensity === 'chill' ? 1 : this.selectedDensity === 'blitz' ? 3 : 2;
          const speed = this.selectedDensity === 'chill' ? 2.65 : this.selectedDensity === 'blitz' ? 3.6 : 3.1;
          customTracks.push({ id, name, style: 'custom', tag: 'Custom', bpm: a.bpm, level, speed, density: this.selectedDensity, audioBuffer: decoded });
          Engine.selectedTrackId = id;
          if (raw.byteLength < 20 * 1024 * 1024) CustomDB.put({ id, name, bpm: a.bpm, level, speed, density: this.selectedDensity, data: raw });
          this.renderTrackGrid(); this.closeUploadModal();
        } catch (err) {
          st.textContent = 'Could not read that file. Try MP3, WAV, or OGG.'; st.classList.add('error');
        } finally { btn.disabled = false; btn.textContent = 'Add track'; }
      });

      document.getElementById('btn-play').addEventListener('click', () => Engine.startTrack(Engine.selectedTrackId));
      document.getElementById('btn-play-again').addEventListener('click', () => Engine.startTrack(Engine.selectedTrackId));
      document.getElementById('btn-resume').addEventListener('click', () => Engine.resume());
      document.getElementById('btn-restart').addEventListener('click', () => Engine.startTrack(Engine.selectedTrackId));
      document.getElementById('btn-hud-restart').addEventListener('click', () => Engine.startTrack(Engine.selectedTrackId));
      document.getElementById('btn-quit').addEventListener('click', () => Engine.quitToMenu());
      document.getElementById('btn-results-menu').addEventListener('click', () => Engine.quitToMenu());
      document.getElementById('btn-pause').addEventListener('click', () => Engine.pause());

      const muteBtn = document.getElementById('btn-mute');
      muteBtn.addEventListener('click', () => {
        AudioEngine.init();
        const next = !AudioEngine.muted; AudioEngine.setMuted(next);
        muteBtn.setAttribute('aria-pressed', String(next));
        document.getElementById('icon-sound-on').classList.toggle('hidden', next);
        document.getElementById('icon-sound-off').classList.toggle('hidden', !next);
      });

      document.getElementById('btn-open-board').addEventListener('click', () => { this.renderBoard(Engine.selectedTrackId); this.showScreen('board'); });
      document.getElementById('btn-results-board').addEventListener('click', () => { this.renderBoard(Engine.selectedTrackId); this.showScreen('board'); });
      document.getElementById('btn-close-board').addEventListener('click', () => { this.renderTrackGrid(); this.showScreen(this.previousScreen === 'results' ? 'results' : 'title'); });

      let armed = false;
      const cb = document.getElementById('btn-clear-board');
      cb.addEventListener('click', () => {
        if (!armed) { armed = true; cb.textContent = 'Click again to clear'; setTimeout(() => { armed = false; cb.textContent = 'Clear track'; }, 3000); return; }
        armed = false; cb.textContent = 'Clear track';
        Storage.clearTrack(Engine.boardTrackId); this.renderBoard(Engine.boardTrackId); this.renderTrackGrid();
      });

      document.getElementById('save-score-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!Engine.lastResult || Engine.lastResult.saved) return;
        const name = (document.getElementById('player-name').value.trim() || 'Player').slice(0, 16);
        Storage.addEntry(Engine.lastResult.trackId, { name, score: Engine.lastResult.score, accuracy: Engine.lastResult.accuracy, maxCombo: Engine.lastResult.maxCombo, rank: Engine.lastResult.rank, savedAt: Date.now() });
        Engine.lastResult.saved = true;
        document.getElementById('btn-save-score').disabled = true; document.getElementById('btn-save-score').textContent = 'Saved';
        document.getElementById('save-status').textContent = 'Saved for ' + name + '.';
      });

      document.getElementById('btn-copy-code').addEventListener('click', () => {
        const el = document.getElementById('reward-code-text');
        const orig = Engine.lastResult && Engine.lastResult.rewardCode ? Engine.lastResult.rewardCode : el.textContent;
        this.copyText(orig, () => { el.textContent = 'COPIED'; setTimeout(() => { el.textContent = orig; }, 1200); });
      });

      const sb = document.getElementById('btn-share-score');
      sb.addEventListener('click', () => {
        if (!Engine.lastResult) return;
        const r = Engine.lastResult;
        this.copyText('Jingle Beat — ' + r.trackName + ': ' + r.score.toLocaleString() + ' (' + r.rank + ', ' + r.accuracy + '%)', () => {
          sb.textContent = 'Copied'; setTimeout(() => { sb.textContent = 'Copy'; }, 1400);
        });
      });

      const laneKeys = { d: 0, a: 0, '1': 0, f: 1, s: 1, '2': 1, j: 2, '3': 2, k: 3, l: 3, '4': 3 };
      window.addEventListener('keydown', (e) => {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        const k = e.key.toLowerCase();
        if (k === 'escape' || k === 'p') {
          if (!document.getElementById('modal-upload').classList.contains('hidden')) { this.closeUploadModal(); return; }
          if (Engine.state === 'PLAYING' || Engine.state === 'COUNTDOWN') Engine.pause();
          else if (Engine.state === 'PAUSED') Engine.resume();
          return;
        }
        if (k === 'arrowleft') { e.preventDefault(); Engine.stepLane(-1); return; }
        if (k === 'arrowright') { e.preventDefault(); Engine.stepLane(1); return; }
        if (k in laneKeys) { e.preventDefault(); Engine.snapLane(laneKeys[k]); }
      });

      const canvas = document.getElementById('game-canvas');
      let dragging = false;
      const handleSteer = (clientX, isTap) => {
        Engine.setTargetByClientX(clientX);
        if (Engine.state !== 'PLAYING') return;
        let lane = 0, best = 99;
        for (let i = 0; i < 4; i++) {
          const d = Math.abs(Engine.targetX - LANE_X[i]);
          if (d < best) { best = d; lane = i; }
        }
        if (isTap || lane !== Engine.lastTouchLane) {
          Engine.lastTouchLane = lane;
          if (isTap) {
            AudioEngine.playTouchBeat();
            if (navigator.vibrate) try { navigator.vibrate(5); } catch (err) {}
          }
          Engine.ripples.push({ laneX: LANE_X[lane], z: 0, color: 'rgba(255,255,255,0.45)', life: 0.45, mega: false });
        }
      };
      canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        AudioEngine.init();
        if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
        handleSteer(e.clientX, true);
      });
      canvas.addEventListener('pointermove', (e) => { if (dragging || e.pointerType === 'mouse') handleSteer(e.clientX, false); });
      canvas.addEventListener('pointerup', () => { dragging = false; });
      canvas.addEventListener('pointercancel', () => { dragging = false; });
      window.addEventListener('orientationchange', () => setTimeout(() => { Engine.resizeCanvas(); Ambient.resize(); }, 180));
    },
  };

  
  UI.applyTheme(Storage.loadTheme());
  Ambient.init();
  Engine.init();
  UI.bindEvents();
  UI.renderTrackGrid();
  UI.restoreCustomTracks();
})();
