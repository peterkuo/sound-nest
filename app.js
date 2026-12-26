'use strict';

// Core data definitions (shared with Node smoke tests via CommonJS export guard).
const TRACKS = [
  {
    id: 'brown',
    code: 'b',
    tone: 'amber',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0 2 3 2 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity="0.55"/></svg>'
  },
  {
    id: 'pink',
    code: 'p',
    tone: 'ice',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="12" x2="4" y2="12"/><line x1="8" y1="9" x2="8" y2="15"/><line x1="12" y1="6" x2="12" y2="18"/><line x1="16" y1="9" x2="16" y2="15"/><line x1="20" y1="11" x2="20" y2="13"/></svg>'
  },
  {
    id: 'rain',
    code: 'r',
    tone: 'ice',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 14a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 6.6 4 4 0 0 0 6.5 14h11z"/><line x1="8" y1="17" x2="7" y2="20"/><line x1="12" y1="17" x2="11" y2="21"/><line x1="16" y1="17" x2="15" y2="20"/></svg>'
  },
  {
    id: 'wind',
    code: 'w',
    tone: 'ice',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M12.59 19.41A2 2 0 1 0 14 16H2"/><path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"/></svg>'
  },
  {
    id: 'warm',
    code: 'h',
    tone: 'amber',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.5 0 7-3.2 7-7.2 0-3.2-2-6.1-4.8-8.8-.3 2.2-1.5 3.4-2.8 4.2C10.8 7.4 10 5 10.6 2 7.2 4.8 5 8.5 5 14.8 5 18.8 7.5 22 12 22z"/></svg>'
  },
  {
    id: 'drone',
    code: 'd',
    tone: 'amber',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" opacity="0.65"/><circle cx="12" cy="12" r="10" opacity="0.32"/></svg>'
  }
];

const PRESETS = [
  {
    id: 'coding',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    mix: { brown: 74, pink: 24, rain: 0, wind: 18, warm: 0, drone: 14 }
  },
  {
    id: 'taipei',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 14a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 6.6 4 4 0 0 0 6.5 14h11z"/><line x1="8" y1="17" x2="7" y2="20"/><line x1="12" y1="17" x2="11" y2="21"/><line x1="16" y1="17" x2="15" y2="20"/></svg>',
    mix: { brown: 38, pink: 0, rain: 78, wind: 30, warm: 20, drone: 0 }
  },
  {
    id: 'sleep',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    mix: { brown: 56, pink: 0, rain: 22, wind: 0, warm: 66, drone: 34 }
  },
  {
    id: 'office',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    mix: { brown: 48, pink: 76, rain: 26, wind: 14, warm: 0, drone: 0 }
  }
];

const CUSTOM_SCENE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>';

function clampPercent(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function encodeMixHash(tracks, masterVol) {
  const parts = [];
  for (const t of TRACKS) {
    const st = tracks[t.id];
    const v = st && st.on ? clampPercent(st.val) : 0;
    if (v > 0) parts.push(t.code + v);
  }
  const mv = clampPercent(masterVol);
  if (mv !== 78) parts.push('m' + mv);
  return parts.length ? '#' + parts.join('-') : '';
}

function decodeMixHash(rawHash) {
  if (!rawHash || typeof rawHash !== 'string') return null;
  const clean = rawHash.replace(/^#/, '').trim();
  if (!clean) return null;

  const codeToId = Object.fromEntries(TRACKS.map(t => [t.code, t.id]));
  const knownIds = new Set(TRACKS.map(t => t.id));
  const resultTracks = {};
  let masterVol = null;
  let presetId = null;
  let matched = false;

  if (clean.includes('=')) {
    const params = new URLSearchParams(clean);
    const p = params.get('preset');
    const found = PRESETS.find(item => item.id === p);
    if (found) {
      presetId = found.id;
      for (const t of TRACKS) {
        const v = clampPercent(found.mix[t.id] || 0);
        resultTracks[t.id] = { on: v > 0, val: v };
      }
      matched = true;
    }
    for (const [k, v] of params.entries()) {
      if (knownIds.has(k)) {
        const pct = clampPercent(v);
        resultTracks[k] = { on: pct > 0, val: pct };
        matched = true;
      } else if (k === 'master' || k === 'm') {
        masterVol = clampPercent(v);
        matched = true;
      }
    }
  } else {
    for (const token of clean.split('-')) {
      const m = /^([bprwhdm])(\d{1,3})$/.exec(token);
      if (!m) continue;
      const code = m[1];
      const pct = clampPercent(m[2]);
      if (code === 'm') {
        masterVol = pct;
      } else if (codeToId[code]) {
        resultTracks[codeToId[code]] = { on: pct > 0, val: pct };
      }
      matched = true;
    }
  }

  if (!matched) return null;
  const tracks = {};
  for (const t of TRACKS) {
    tracks[t.id] = resultTracks[t.id] || { on: false, val: 0 };
  }
  return { tracks, masterVol, presetId };
}

// Exposed global state flag for site.js update guard (do not reload while playing).
let isPlaying = false;

if (typeof module !== 'undefined') {
  module.exports = { TRACKS, PRESETS, clampPercent, encodeMixHash, decodeMixHash };
}

if (typeof document !== 'undefined') {
  (() => {
    const STORAGE_LANG = 'sound-nest.language';
    const STORAGE_MIX = 'sound-nest.mix.v1';
    const STORAGE_FX = 'sound-nest.ambient-fx';
    const SCHEMA_VERSION = 1;
    const TOAST_MS = 1800;
    const TOAST_UNDO_MS = 4500;
    const OFFICIAL_URL = 'https://peterkuo.github.io/sound-nest/';
    const VERSION_DISPLAY = RELEASE;

    const el = id => document.getElementById(id);
    const language = el('language');
    const dialog = el('helpDialog');

    let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
    try { choice ||= matchLanguage(localStorage.getItem(STORAGE_LANG)); } catch {}

    let ambientFx = true;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const savedFx = localStorage.getItem(STORAGE_FX);
      if (savedFx === '0') ambientFx = false;
      else if (savedFx === '1') ambientFx = true;
      else if (reducedMotion) ambientFx = false;
    } catch {
      if (reducedMotion) ambientFx = false;
    }

    const state = {
      lang: 'en',
      isPlaying: false,
      masterVol: 78,
      isMuted: false,
      activePresetId: 'taipei',
      loadedFromShare: false,
      audioError: false,
      tracks: {
        brown: { on: true, val: 38 },
        pink:  { on: false, val: 0 },
        rain:  { on: true, val: 78 },
        wind:  { on: true, val: 30 },
        warm:  { on: true, val: 20 },
        drone: { on: false, val: 0 }
      },
      timerMinutes: 0,
      timerRemainingSec: 0,
      timerInterval: null,
      isFadingOut: false
    };

    function loadSavedMix() {
      try {
        const raw = localStorage.getItem(STORAGE_MIX);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
        // Accept v0 (legacy objects without schemaVersion) and v1 seamlessly; ignore unknown future schemas.
        const version = Number.isInteger(parsed.schemaVersion) ? parsed.schemaVersion : 0;
        if (version > SCHEMA_VERSION) return;
        if (typeof parsed.masterVol === 'number' && Number.isFinite(parsed.masterVol)) {
          state.masterVol = clampPercent(parsed.masterVol);
        }
        if (parsed.tracks && typeof parsed.tracks === 'object' && !Array.isArray(parsed.tracks)) {
          for (const t of TRACKS) {
            const item = parsed.tracks[t.id];
            if (item && typeof item === 'object') {
              const val = clampPercent(item.val);
              state.tracks[t.id] = { on: Boolean(item.on) && val > 0, val };
            }
          }
        }
        state.activePresetId = PRESETS.some(p => p.id === parsed.activePresetId) ? parsed.activePresetId : null;
      } catch {}
    }

    function saveMix() {
      if (state.loadedFromShare) return;
      try {
        localStorage.setItem(STORAGE_MIX, JSON.stringify({
          schemaVersion: SCHEMA_VERSION,
          masterVol: state.masterVol,
          activePresetId: state.activePresetId,
          tracks: state.tracks
        }));
      } catch {}
    }

    // Load saved preferences first, then apply shared hash (without overwriting saved default).
    loadSavedMix();
    const sharedMix = decodeMixHash(location.hash);
    if (sharedMix) {
      state.loadedFromShare = true;
      state.tracks = sharedMix.tracks;
      state.activePresetId = sharedMix.presetId;
      if (sharedMix.masterVol !== null) state.masterVol = sharedMix.masterVol;
    }

    // ============================================================
    // Pure Procedural WebAudio Synthesis Engine (0KB external)
    // ============================================================
    class SoundNestEngine {
      constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.analyser = null;
        this.trackGains = {};
        this.initialized = false;
        this.suspendTimer = null;
      }

      init() {
        if (this.initialized) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) throw Error('WebAudio unavailable');
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;

        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.knee.value = 24;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.015;
        compressor.release.value = 0.25;

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.85;

        this.masterGain.connect(compressor);
        compressor.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        this._buildBrownNoise();
        this._buildPinkNoise();
        this._buildRain();
        this._buildWind();
        this._buildWarmHum();
        this._buildDeepDrone();

        this.initialized = true;
      }

      _makeTrackGain(id) {
        const g = this.ctx.createGain();
        g.gain.value = 0;
        g.connect(this.masterGain);
        this.trackGains[id] = g;
        return g;
      }

      _createLoopSource(buffer) {
        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.start();
        return source;
      }

      _crossfadeLoop(buf, fadeSeconds = 0.3) {
        const fadeLen = Math.min(Math.floor(this.ctx.sampleRate * fadeSeconds), Math.floor(buf.length / 4));
        if (fadeLen <= 1) return buf;
        const start = buf.length - fadeLen;
        for (let ch = 0; ch < buf.numberOfChannels; ch++) {
          const data = buf.getChannelData(ch);
          for (let i = 0; i < fadeLen; i++) {
            const w = 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeLen);
            data[i] = data[i] * w + data[start + i] * (1 - w);
          }
        }
        return buf;
      }

      _generateWhiteBuffer(seconds = 11) {
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * seconds);
        const buf = this.ctx.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
          const data = buf.getChannelData(ch);
          for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        }
        return this._crossfadeLoop(buf, 0.3);
      }

      _generatePinkBuffer(seconds = 13) {
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * seconds);
        const buf = this.ctx.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
          const data = buf.getChannelData(ch);
          let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
          for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
            b6 = white * 0.115926;
          }
        }
        return this._crossfadeLoop(buf, 0.3);
      }

      _generateBrownBuffer(seconds = 11) {
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * seconds);
        const buf = this.ctx.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
          const data = buf.getChannelData(ch);
          let lastOut = 0;
          let prevIn = 0;
          let prevHp = 0;
          for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            lastOut = (lastOut + 0.022 * white) / 1.022;
            const raw = lastOut * 2.8;
            // Gentle DC-blocker (~10 Hz) prevents random-walk loop thump.
            prevHp = raw - prevIn + 0.9985 * prevHp;
            prevIn = raw;
            data[i] = prevHp;
          }
        }
        return this._crossfadeLoop(buf, 0.35);
      }

      _generateDropletBuffer(seconds, density) {
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * seconds);
        const dropBuf = this.ctx.createBuffer(2, len, sr);
        for (let ch = 0; ch < 2; ch++) {
          const d = dropBuf.getChannelData(ch);
          for (let i = 0; i < len; i++) {
            if (Math.random() < density) {
              const amp = 0.25 + Math.random() * 0.75;
              const decay = 9 + Math.random() * 5;
              for (let k = 0; k < 42 && i + k < len; k++) {
                d[i + k] += (Math.random() * 2 - 1) * amp * Math.exp(-k / decay);
              }
            }
          }
        }
        return this._crossfadeLoop(dropBuf, 0.25);
      }

      _buildBrownNoise() {
        const out = this._makeTrackGain('brown');
        const node = this._createLoopSource(this._generateBrownBuffer(11));
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 20;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 420;
        lp.Q.value = 0.7;
        node.connect(hp);
        hp.connect(lp);
        lp.connect(out);
      }

      _buildPinkNoise() {
        const out = this._makeTrackGain('pink');
        const node = this._createLoopSource(this._generatePinkBuffer(13));
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2200;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 110;
        node.connect(hp);
        hp.connect(lp);
        lp.connect(out);
      }

      _buildRain() {
        const out = this._makeTrackGain('rain');
        const srcSteady = this._createLoopSource(this._generateWhiteBuffer(11));
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1250;
        bp.Q.value = 0.55;
        const steadyGain = this.ctx.createGain();
        steadyGain.gain.value = 0.22;

        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 0.14;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.04;
        lfo.connect(lfoGain);
        lfoGain.connect(steadyGain.gain);
        lfo.start();

        srcSteady.connect(bp);
        bp.connect(steadyGain);
        steadyGain.connect(out);

        // Two coprime-length droplet loops (11s & 17s => 187s combined period) avoid 5s rhythmic repetition.
        const srcDropA = this._createLoopSource(this._generateDropletBuffer(11, 0.00085));
        const srcDropB = this._createLoopSource(this._generateDropletBuffer(17, 0.00075));
        const dropBp = this.ctx.createBiquadFilter();
        dropBp.type = 'bandpass';
        dropBp.frequency.value = 2600;
        dropBp.Q.value = 1.8;
        const dropGain = this.ctx.createGain();
        dropGain.gain.value = 0.34;
        srcDropA.connect(dropBp);
        srcDropB.connect(dropBp);
        dropBp.connect(dropGain);
        dropGain.connect(out);
      }

      _buildWind() {
        const out = this._makeTrackGain('wind');
        const node = this._createLoopSource(this._generatePinkBuffer(13));
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 460;
        bp.Q.value = 3.2;

        const lfo1 = this.ctx.createOscillator();
        lfo1.type = 'sine';
        lfo1.frequency.value = 0.095;
        const lfo1Depth = this.ctx.createGain();
        lfo1Depth.gain.value = 210;
        lfo1.connect(lfo1Depth);
        lfo1Depth.connect(bp.frequency);
        lfo1.start();

        const lfo2 = this.ctx.createOscillator();
        lfo2.type = 'sine';
        lfo2.frequency.value = 0.037;
        const lfo2Depth = this.ctx.createGain();
        lfo2Depth.gain.value = 95;
        lfo2.connect(lfo2Depth);
        lfo2Depth.connect(bp.frequency);
        lfo2.start();

        const windGain = this.ctx.createGain();
        windGain.gain.value = 1.45;
        node.connect(bp);
        bp.connect(windGain);
        windGain.connect(out);
      }

      _buildWarmHum() {
        const out = this._makeTrackGain('warm');
        const node = this._createLoopSource(this._generateBrownBuffer(11));
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 20;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 155;
        lp.Q.value = 1.2;
        const noiseGain = this.ctx.createGain();
        noiseGain.gain.value = 0.85;
        node.connect(hp);
        hp.connect(lp);
        lp.connect(noiseGain);
        noiseGain.connect(out);

        const osc1 = this.ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.value = 68;
        const g1 = this.ctx.createGain();
        g1.gain.value = 0.09;
        osc1.connect(g1);
        g1.connect(out);
        osc1.start();

        const osc2 = this.ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.value = 136;
        const lp2 = this.ctx.createBiquadFilter();
        lp2.type = 'lowpass';
        lp2.frequency.value = 190;
        const g2 = this.ctx.createGain();
        g2.gain.value = 0.035;
        osc2.connect(lp2);
        lp2.connect(g2);
        g2.connect(out);
        osc2.start();
      }

      _buildDeepDrone() {
        const out = this._makeTrackGain('drone');
        const droneBus = this.ctx.createGain();
        droneBus.gain.value = 0.24;

        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 0.08;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.055;
        lfo.connect(lfoGain);
        lfoGain.connect(droneBus.gain);
        lfo.start();

        const partials = [
          { freq: 136.1, gain: 0.42 },
          { freq: 136.65, gain: 0.24 },
          { freq: 204.15, gain: 0.16 },
          { freq: 272.2, gain: 0.11 },
          { freq: 408.3, gain: 0.04 }
        ];

        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 720;

        for (const p of partials) {
          const osc = this.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = p.freq;
          const g = this.ctx.createGain();
          g.gain.value = p.gain;
          osc.connect(g);
          g.connect(lp);
          osc.start();
        }

        lp.connect(droneBus);
        droneBus.connect(out);
      }

      async setPlaying(playing) {
        clearTimeout(this.suspendTimer);
        if (playing) {
          this.init();
          if (this.ctx.state === 'suspended') await this.ctx.resume();
          this.syncAllTracks(0.08);
          this.setMasterVolume(state.isMuted ? 0 : state.masterVol / 100, 0.35);
        } else if (this.initialized) {
          this.setMasterVolume(0, 0.22);
          // Suspend audio graph after fade-out to save battery (no silent keepalive).
          this.suspendTimer = setTimeout(() => {
            if (!state.isPlaying && this.ctx && this.ctx.state === 'running') {
              this.ctx.suspend().catch(() => {});
            }
          }, 650);
        }
      }

      setMasterVolume(norm, timeConst = 0.06) {
        if (!this.initialized) return;
        const now = this.ctx.currentTime;
        const target = Math.max(0.0001, Math.min(1, norm * norm * 0.95));
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(norm <= 0.001 ? 0.0001 : target, now, timeConst);
      }

      setTrackLevel(id, on, val0to100, timeConst = 0.06) {
        if (!this.initialized || !this.trackGains[id]) return;
        const now = this.ctx.currentTime;
        const norm = on ? val0to100 / 100 : 0;
        const gain = norm <= 0 ? 0 : Math.pow(norm, 1.35) * 0.75;
        this.trackGains[id].gain.cancelScheduledValues(now);
        this.trackGains[id].gain.setTargetAtTime(gain, now, timeConst);
      }

      syncAllTracks(timeConst = 0.06) {
        for (const t of TRACKS) {
          const st = state.tracks[t.id];
          this.setTrackLevel(t.id, st.on, st.val, timeConst);
        }
      }

      getFrequencyData(targetArray) {
        if (!this.initialized || !this.analyser || this.ctx.state !== 'running') return false;
        this.analyser.getByteFrequencyData(targetArray);
        return true;
      }
    }

    const engine = new SoundNestEngine();

    // ============================================================
    // DOM References & UI Helpers
    // ============================================================
    const dom = {
      version: el('version'),
      playBtn: el('playBtn'),
      playIcon: el('playIcon'),
      pauseIcon: el('pauseIcon'),
      statusText: el('statusText'),
      activeSceneTitle: el('activeSceneTitle'),
      activeSceneIcon: el('activeSceneIcon'),
      activeSceneName: el('activeSceneName'),
      activeSceneSub: el('activeSceneSub'),
      masterSlider: el('masterSlider'),
      masterVal: el('masterVal'),
      muteBtn: el('muteBtn'),
      volOnIcon: el('volOnIcon'),
      volOffIcon: el('volOffIcon'),
      timerLabel: el('timerLabel'),
      timerOffBtn: el('timerOffBtn'),
      timerCountdown: el('timerCountdown'),
      timerCountdownText: el('timerCountdownText'),
      presetsHeading: el('presetsHeading'),
      presetsGrid: el('presetsGrid'),
      mixerHeading: el('mixerHeading'),
      mixerGrid: el('mixerGrid'),
      shareBtn: el('shareBtn'),
      randomBtn: el('randomBtn'),
      clearBtn: el('clearBtn'),
      footerLine1: el('footerLine1'),
      footerLine2: el('footerLine2'),
      toast: el('toast'),
      toastMsg: el('toastMsg'),
      toastUndoBtn: el('toastUndoBtn'),
      errorBanner: el('errorBanner'),
      errorResetBtn: el('errorResetBtn'),
      errorReloadBtn: el('errorReloadBtn'),
      errorDismissBtn: el('errorDismissBtn'),
      helpShareBtn: el('helpShareBtn'),
      helpShareStatus: el('helpShareStatus'),
      ambientFxToggle: el('ambientFxToggle'),
      ambientFxLabel: el('ambientFxLabel'),
      shareFallback: el('shareFallback'),
      shareUrlLabel: el('shareUrlLabel'),
      shareUrlInput: el('shareUrlInput'),
      guideAboutTitle: el('guideAboutTitle'),
      guidePlay: el('guidePlay'),
      guideMix: el('guideMix'),
      guideTimer: el('guideTimer'),
      guideShare: el('guideShare'),
      guideMobile: el('guideMobile'),
      guidePrefsTitle: el('guidePrefsTitle'),
      moreAppsLink: el('moreAppsLink')
    };

    dom.version.textContent = VERSION_DISPLAY;
    dom.ambientFxToggle.checked = ambientFx;

    let toastTimer = null;
    let undoSnapshot = null;

    function hideToast() {
      dom.toast.classList.remove('show', 'has-action');
      dom.toastUndoBtn.hidden = true;
      if (typeof dom.toast.hidePopover === 'function') {
        try { dom.toast.hidePopover(); } catch {}
      }
    }

    function showToast(msg, options) {
      const hasUndo = Boolean(options && typeof options.onUndo === 'function');
      dom.toastMsg.textContent = msg;
      dom.toastUndoBtn.hidden = !hasUndo;
      if (hasUndo) {
        dom.toastUndoBtn.textContent = messages[state.lang]?.undo || messages.en.undo;
        undoSnapshot = options.onUndo;
        dom.toast.classList.add('has-action');
      } else {
        undoSnapshot = null;
        dom.toast.classList.remove('has-action');
      }
      if (typeof dom.toast.showPopover === 'function') {
        try { dom.toast.showPopover(); } catch {}
      }
      dom.toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(hideToast, hasUndo ? TOAST_UNDO_MS : TOAST_MS);
    }

    dom.toastUndoBtn.addEventListener('click', () => {
      const fn = undoSnapshot;
      undoSnapshot = null;
      clearTimeout(toastTimer);
      hideToast();
      if (fn) fn();
    });

    function showErrorBanner(err) {
      const msg = String((err && (err.message || err)) || '');
      if (/ResizeObserver loop/i.test(msg)) return;
      if (dom.errorBanner) dom.errorBanner.hidden = false;
    }

    window.addEventListener('error', event => {
      showErrorBanner(event && (event.error || event.message));
    });
    window.addEventListener('unhandledrejection', event => {
      showErrorBanner(event && event.reason);
    });

    if (dom.errorResetBtn) {
      dom.errorResetBtn.addEventListener('click', () => {
        try {
          localStorage.removeItem(STORAGE_LANG);
          localStorage.removeItem(STORAGE_MIX);
          localStorage.removeItem(STORAGE_FX);
        } catch {}
        if (location.protocol !== 'file:') {
          try { history.replaceState(null, '', location.pathname + location.search); } catch {}
        }
        history.go(0);
      });
    }
    if (dom.errorReloadBtn) {
      dom.errorReloadBtn.addEventListener('click', () => history.go(0));
    }
    if (dom.errorDismissBtn) {
      dom.errorDismissBtn.addEventListener('click', () => { dom.errorBanner.hidden = true; });
    }

    function updateSliderFill(slider, color) {
      const pct = clampPercent(slider.value);
      slider.style.setProperty('--track-fill', `${pct}%`);
      slider.style.setProperty('--track-color', color);
    }

    function buildPresetsDOM() {
      dom.presetsGrid.innerHTML = PRESETS.map(p => `
        <button type="button" class="preset-card ${state.activePresetId === p.id ? 'active' : ''}" data-preset="${p.id}">
          <div class="preset-top">
            <span class="preset-icon" aria-hidden="true">${p.icon}</span>
            <span class="preset-dot" aria-hidden="true"></span>
          </div>
          <div class="preset-name" data-preset-name="${p.id}"></div>
          <div class="preset-desc" data-preset-desc="${p.id}"></div>
        </button>
      `).join('');

      dom.presetsGrid.querySelectorAll('.preset-card').forEach(btn => {
        btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
      });
    }

    function buildMixerDOM() {
      dom.mixerGrid.innerHTML = TRACKS.map(t => {
        const st = state.tracks[t.id];
        return `
          <article class="track-card tone-${t.tone} ${st.on && st.val > 0 ? 'is-on' : ''}" data-track="${t.id}">
            <div class="track-head">
              <div class="track-meta">
                <div class="track-icon-box" aria-hidden="true">${t.icon}</div>
                <div>
                  <div class="track-title" data-track-name="${t.id}"></div>
                  <div class="track-sub" data-track-sub="${t.id}"></div>
                </div>
              </div>
              <button type="button" class="switch-btn" data-toggle="${t.id}" aria-pressed="${st.on && st.val > 0}"></button>
            </div>
            <div class="slider-row">
              <input type="range" class="sn-slider" data-slider="${t.id}" min="0" max="100" value="${st.val}">
              <span class="track-pct" data-pct="${t.id}">${st.on ? st.val : 0}%</span>
            </div>
          </article>
        `;
      }).join('');

      for (const t of TRACKS) {
        const card = dom.mixerGrid.querySelector(`[data-track="${t.id}"]`);
        const toggle = card.querySelector(`[data-toggle="${t.id}"]`);
        const slider = card.querySelector(`[data-slider="${t.id}"]`);

        toggle.addEventListener('click', () => {
          const st = state.tracks[t.id];
          st.on = !st.on;
          if (st.on && st.val === 0) st.val = 48;
          state.loadedFromShare = false;
          markCustomScene();
          syncTrackUI(t.id);
          saveMix();
          engine.setTrackLevel(t.id, st.on, st.val);
          if (st.on && !state.isPlaying) togglePlay(true);
        });

        slider.addEventListener('input', () => {
          const val = clampPercent(slider.value);
          const st = state.tracks[t.id];
          st.val = val;
          st.on = val > 0;
          state.loadedFromShare = false;
          markCustomScene();
          syncTrackUI(t.id);
          saveMix();
          engine.setTrackLevel(t.id, st.on, st.val, 0.03);
          if (st.on && !state.isPlaying) togglePlay(true);
        });

        syncTrackUI(t.id);
      }
    }

    function syncTrackUI(id) {
      const t = TRACKS.find(item => item.id === id);
      const st = state.tracks[id];
      const card = dom.mixerGrid.querySelector(`[data-track="${id}"]`);
      if (!card) return;
      const slider = card.querySelector(`[data-slider="${id}"]`);
      const pct = card.querySelector(`[data-pct="${id}"]`);
      const toggle = card.querySelector(`[data-toggle="${id}"]`);

      const active = st.on && st.val > 0;
      card.classList.toggle('is-on', active);
      toggle.setAttribute('aria-pressed', String(active));
      slider.value = String(st.val);
      pct.textContent = `${active ? st.val : 0}%`;

      const color = t.tone === 'amber' ? '#F5B971' : '#7CC4FA';
      updateSliderFill(slider, active ? color : 'rgba(148, 179, 255, 0.25)');
    }

    function markCustomScene() {
      if (state.activePresetId !== null) {
        state.activePresetId = null;
        dom.presetsGrid.querySelectorAll('.preset-card').forEach(c => c.classList.remove('active'));
        updateHeroText();
      }
    }

    function updateMediaSession() {
      if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
      try {
        const copy = getAppCopy(state.lang);
        const scene = state.activePresetId
          ? PRESETS.find(p => p.id === state.activePresetId)
          : null;
        navigator.mediaSession.metadata = new MediaMetadata({
          title: scene ? copy.presets[scene.id].name : copy.customScene,
          artist: 'SoundNest',
          album: copy.pageTitle
        });
        navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused';
        navigator.mediaSession.setActionHandler('play', () => togglePlay(true));
        navigator.mediaSession.setActionHandler('pause', () => togglePlay(false));
      } catch {}
    }

    function updateHeroText() {
      const copy = getAppCopy(state.lang);
      if (state.audioError) {
        dom.statusText.textContent = copy.statusAudioError;
      } else if (state.isFadingOut) {
        dom.statusText.textContent = copy.statusFading;
      } else if (state.isPlaying) {
        dom.statusText.textContent = copy.statusPlaying;
      } else if (state.loadedFromShare && !engine.initialized) {
        dom.statusText.textContent = copy.statusShared;
      } else {
        dom.statusText.textContent = engine.initialized ? copy.statusPaused : copy.statusReady;
      }

      if (state.activePresetId) {
        const p = PRESETS.find(x => x.id === state.activePresetId);
        dom.activeSceneIcon.innerHTML = p.icon;
        dom.activeSceneName.textContent = copy.presets[p.id].name;
      } else {
        dom.activeSceneIcon.innerHTML = CUSTOM_SCENE_ICON;
        dom.activeSceneName.textContent = copy.customScene;
      }
      dom.activeSceneSub.textContent = state.isPlaying ? copy.hintPlaying : copy.hintReady;
      dom.playBtn.setAttribute('aria-label', state.isPlaying ? copy.pauseAria : copy.playAria);
      dom.playBtn.setAttribute('aria-pressed', String(state.isPlaying));
      dom.muteBtn.setAttribute('aria-label', state.isMuted ? copy.unmuteAria : copy.muteAria);
      dom.muteBtn.setAttribute('aria-pressed', String(state.isMuted));
      dom.masterSlider.setAttribute('aria-label', copy.masterVolAria);
    }

    // ============================================================
    // 18-Language Framework + Beta zh-TW / en Copy
    // ============================================================
    language.add(new Option('', 'auto'));
    for (const [code, text] of Object.entries(messages)) {
      language.add(new Option(text.name, code));
    }

    function translate() {
      const code = choice || detectLanguage(navigator.languages, navigator.language);
      state.lang = code;
      const t = messages[code];
      const copy = getAppCopy(code);

      document.documentElement.lang = code;
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
      document.title = copy.pageTitle;
      language.options[0].textContent = t.auto;
      language.value = choice || 'auto';

      for (const id of ['language', 'help', 'close']) {
        el(id).setAttribute('aria-label', t[id]);
      }
      if (dom.errorDismissBtn) dom.errorDismissBtn.setAttribute('aria-label', t.close);
      for (const node of document.querySelectorAll('[data-text]')) {
        const key = node.dataset.text;
        if (t[key]) node.textContent = t[key];
      }

      dom.timerLabel.textContent = copy.timerLabel;
      dom.timerOffBtn.textContent = copy.timerOff;
      dom.presetsHeading.textContent = copy.presetsHeading;
      dom.mixerHeading.textContent = copy.mixerHeading;
      dom.shareBtn.textContent = copy.shareMix;
      dom.randomBtn.textContent = copy.randomMix;
      dom.clearBtn.textContent = copy.clearAll;
      dom.footerLine1.textContent = copy.footer1;
      dom.footerLine2.textContent = copy.footer2;
      dom.guideAboutTitle.textContent = copy.guideAboutTitle;
      dom.guidePlay.innerHTML = copy.guidePlay;
      dom.guideMix.innerHTML = copy.guideMix;
      dom.guideTimer.innerHTML = copy.guideTimer;
      dom.guideShare.innerHTML = copy.guideShare;
      dom.guideMobile.innerHTML = copy.guideMobile;
      dom.guidePrefsTitle.textContent = copy.guidePrefsTitle;
      dom.ambientFxLabel.textContent = copy.ambientFxLabel;
      dom.shareUrlLabel.textContent = copy.shareUrlLabel;
      dom.moreAppsLink.textContent = t.moreApps;
      dom.moreAppsLink.setAttribute('aria-label', t.moreAppsAria);

      for (const p of PRESETS) {
        const n = dom.presetsGrid.querySelector(`[data-preset-name="${p.id}"]`);
        const d = dom.presetsGrid.querySelector(`[data-preset-desc="${p.id}"]`);
        if (n) n.textContent = copy.presets[p.id].name;
        if (d) d.textContent = copy.presets[p.id].desc;
      }

      for (const tr of TRACKS) {
        const label = copy.tracks[tr.id];
        const n = dom.mixerGrid.querySelector(`[data-track-name="${tr.id}"]`);
        const s = dom.mixerGrid.querySelector(`[data-track-sub="${tr.id}"]`);
        const toggle = dom.mixerGrid.querySelector(`[data-toggle="${tr.id}"]`);
        const slider = dom.mixerGrid.querySelector(`[data-slider="${tr.id}"]`);
        if (n) n.textContent = label.name;
        if (s) s.textContent = label.sub;
        if (toggle) toggle.setAttribute('aria-label', label.name);
        if (slider) slider.setAttribute('aria-label', label.name);
      }

      updateHeroText();
      updateMediaSession();
    }

    language.onchange = () => {
      choice = matchLanguage(language.value);
      try {
        if (choice) localStorage.setItem(STORAGE_LANG, choice);
        else localStorage.removeItem(STORAGE_LANG);
      } catch {}
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
      translate();
    };
    window.addEventListener('languagechange', () => { if (!choice) translate(); });

    el('help').onclick = () => dialog.showModal();

    // ============================================================
    // Smooth Fader Interpolation
    // ============================================================
    let animFrameMix = null;
    function animateToMix(targetMix) {
      if (animFrameMix) cancelAnimationFrame(animFrameMix);

      const startVals = {};
      for (const t of TRACKS) {
        startVals[t.id] = state.tracks[t.id].on ? state.tracks[t.id].val : 0;
      }

      const duration = reducedMotion ? 1 : 520;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - progress, 3);

        for (const t of TRACKS) {
          const from = startVals[t.id];
          const to = clampPercent(targetMix[t.id] || 0);
          const cur = Math.round(from + (to - from) * ease);
          state.tracks[t.id].val = cur;
          state.tracks[t.id].on = cur > 0;
          syncTrackUI(t.id);
          engine.setTrackLevel(t.id, cur > 0, cur, 0.05);
        }

        if (progress < 1) {
          animFrameMix = requestAnimationFrame(step);
        } else {
          animFrameMix = null;
          saveMix();
        }
      }
      animFrameMix = requestAnimationFrame(step);
    }

    function applyPreset(presetId) {
      const preset = PRESETS.find(p => p.id === presetId);
      if (!preset) return;
      state.loadedFromShare = false;
      state.activePresetId = presetId;
      dom.presetsGrid.querySelectorAll('.preset-card').forEach(c => {
        c.classList.toggle('active', c.dataset.preset === presetId);
      });
      animateToMix(preset.mix);
      if (!state.isPlaying) togglePlay(true);
      updateHeroText();
      updateMediaSession();
      showToast(getAppCopy(state.lang).toastPreset(getAppCopy(state.lang).presets[preset.id].name));
    }

    // ============================================================
    // Playback, Master Volume, Timer & Share Link
    // ============================================================
    async function togglePlay(forceState) {
      const next = typeof forceState === 'boolean' ? forceState : !state.isPlaying;
      state.isPlaying = next;
      isPlaying = next;
      state.isFadingOut = false;
      state.audioError = false;

      document.body.classList.toggle('is-playing', next);
      dom.playIcon.hidden = next;
      dom.pauseIcon.hidden = !next;
      updateHeroText();
      if (waveCtrl) waveCtrl.sync();

      try {
        await engine.setPlaying(next);
      } catch {
        state.isPlaying = false;
        isPlaying = false;
        state.audioError = true;
        document.body.classList.remove('is-playing');
        dom.playIcon.hidden = false;
        dom.pauseIcon.hidden = true;
        updateHeroText();
        if (waveCtrl) waveCtrl.sync();
      }
      updateMediaSession();
    }

    function updateMasterUI() {
      const effective = state.isMuted ? 0 : state.masterVol;
      dom.masterVal.textContent = `${effective}%`;
      dom.masterSlider.value = String(state.masterVol);
      const silent = state.isMuted || state.masterVol === 0;
      dom.volOnIcon.hidden = silent;
      dom.volOffIcon.hidden = !silent;
      updateSliderFill(dom.masterSlider, state.isMuted ? 'rgba(148,179,255,0.28)' : '#F5B971');
      if (state.isPlaying && !state.isFadingOut) {
        engine.setMasterVolume(effective / 100, 0.05);
      }
      updateHeroText();
    }

    function renderTimerDisplay() {
      const m = Math.floor(state.timerRemainingSec / 60);
      const s = state.timerRemainingSec % 60;
      dom.timerCountdownText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function setSleepTimer(minutes) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      state.timerMinutes = minutes;
      state.isFadingOut = false;

      document.querySelectorAll('.timer-btn').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.minutes) === minutes);
      });

      const copy = getAppCopy(state.lang);
      if (minutes === 0) {
        state.timerRemainingSec = 0;
        dom.timerCountdown.classList.remove('visible');
        if (state.isPlaying) {
          engine.setMasterVolume(state.isMuted ? 0 : state.masterVol / 100, 0.2);
        }
        updateHeroText();
        showToast(copy.toastTimerOff);
        return;
      }

      state.timerRemainingSec = minutes * 60;
      renderTimerDisplay();
      dom.timerCountdown.classList.add('visible');
      showToast(copy.toastTimerSet(minutes));
      if (!state.isPlaying) togglePlay(true);

      state.timerInterval = setInterval(() => {
        if (!state.isPlaying) return;
        state.timerRemainingSec = Math.max(0, state.timerRemainingSec - 1);
        renderTimerDisplay();

        if (state.timerRemainingSec <= 15 && state.timerRemainingSec > 0) {
          state.isFadingOut = true;
          const ratio = state.timerRemainingSec / 15;
          const baseVol = state.isMuted ? 0 : state.masterVol / 100;
          engine.setMasterVolume(baseVol * ratio, 0.35);
          updateHeroText();
        }

        if (state.timerRemainingSec <= 0) {
          clearInterval(state.timerInterval);
          state.timerInterval = null;
          state.timerMinutes = 0;
          dom.timerCountdown.classList.remove('visible');
          document.querySelectorAll('.timer-btn').forEach(b => {
            b.classList.toggle('active', Number(b.dataset.minutes) === 0);
          });
          togglePlay(false);
          showToast(getAppCopy(state.lang).toastTimerDone);
        }
      }, 1000);
    }

    function buildCleanAppUrl() {
      if (location.protocol === 'file:' || location.hostname === 'peterkuo.github.io') {
        return OFFICIAL_URL;
      }
      return location.origin + location.pathname;
    }

    function buildShareUrl() {
      const hash = encodeMixHash(state.tracks, state.masterVol);
      return buildCleanAppUrl() + hash;
    }

    let shareInlineTimer = null;
    function showInlineShareStatus(msg) {
      if (!dom.helpShareStatus) return;
      dom.helpShareStatus.textContent = msg;
      dom.helpShareStatus.classList.add('show');
      clearTimeout(shareInlineTimer);
      shareInlineTimer = setTimeout(() => {
        dom.helpShareStatus.classList.remove('show');
      }, TOAST_MS);
    }

    async function shareUrlWithFallback(url, title, copiedMsg, readyMsg, inDialog = false) {
      if (navigator.share) {
        try {
          await navigator.share({ title, url });
          dom.shareFallback.hidden = true;
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(url);
          dom.shareFallback.hidden = true;
          if (inDialog && dialog.open) showInlineShareStatus(copiedMsg);
          else showToast(copiedMsg);
          return;
        } catch {}
      }
      dom.shareUrlInput.value = url;
      dom.shareFallback.hidden = false;
      if (inDialog && dialog.open) showInlineShareStatus(readyMsg);
      else showToast(readyMsg);
      if (!dialog.open) dialog.showModal();
      dom.shareUrlInput.focus();
      dom.shareUrlInput.select();
    }

    async function shareCurrentMix() {
      const copy = getAppCopy(state.lang);
      await shareUrlWithFallback(buildShareUrl(), copy.pageTitle, copy.toastSharedCopied, copy.toastSharedReady, false);
    }

    async function shareCleanApp() {
      const t = messages[state.lang] || messages.en;
      const copy = getAppCopy(state.lang);
      await shareUrlWithFallback(buildCleanAppUrl(), copy.pageTitle, t.shareAppCopied, t.shareAppReady, true);
    }

    // ============================================================
    // Ambient Particles & Live Fluid Wave Visualizer
    // ============================================================
    let particleCtrl = null;
    function initBackgroundParticles() {
      const canvas = el('bgCanvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      let w = 0, h = 0, dpr = 1, rafId = 0;
      const particles = [];
      const COUNT = 40;

      function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          r: 0.9 + Math.random() * 2.0,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.08 - Math.random() * 0.2,
          phase: Math.random() * Math.PI * 2,
          warm: Math.random() > 0.55
        });
      }

      resize();
      window.addEventListener('resize', resize);

      function loop(t) {
        rafId = 0;
        if (!ambientFx || reducedMotion || document.hidden) {
          if (!ambientFx || reducedMotion) ctx.clearRect(0, 0, w, h);
          return;
        }
        ctx.clearRect(0, 0, w, h);
        const speedBoost = state.isPlaying ? 1.3 : 0.65;
        for (const p of particles) {
          p.x += p.vx * speedBoost;
          p.y += p.vy * speedBoost;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
          const alpha = (0.13 + 0.22 * (0.5 + 0.5 * Math.sin(t * 0.0012 + p.phase))) * (state.isPlaying ? 1.25 : 0.85);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(245, 185, 113, ${alpha.toFixed(3)})`
            : `rgba(124, 196, 250, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(loop);
      }

      particleCtrl = {
        sync() {
          const shouldRun = ambientFx && !reducedMotion && !document.hidden;
          if (shouldRun && !rafId) {
            rafId = requestAnimationFrame(loop);
          } else if (!shouldRun && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
            if (!ambientFx || reducedMotion) ctx.clearRect(0, 0, w, h);
          }
        }
      };
      particleCtrl.sync();
    }

    let waveCtrl = null;
    function initWaveVisualizer() {
      const canvas = el('waveCanvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const freqData = new Uint8Array(128);
      let w = 0, h = 0, dpr = 1, rafId = 0;

      function drawStaticLine() {
        ctx.clearRect(0, 0, w, h);
        const y = Math.round(h * 0.66) + 0.5;
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, 'rgba(124, 196, 250, 0.0)');
        grad.addColorStop(0.25, 'rgba(124, 196, 250, 0.28)');
        grad.addColorStop(0.5, 'rgba(245, 185, 113, 0.34)');
        grad.addColorStop(0.75, 'rgba(124, 196, 250, 0.28)');
        grad.addColorStop(1, 'rgba(124, 196, 250, 0.0)');
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = Math.max(1, rect.width);
        h = Math.max(1, rect.height);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (!state.isPlaying || reducedMotion) drawStaticLine();
      }

      resize();
      window.addEventListener('resize', resize);

      function drawWave(t, energy, colorTop, colorBottom, ampScale, freqScale, speed, yOffset) {
        const grad = ctx.createLinearGradient(0, h * 0.15, 0, h);
        grad.addColorStop(0, colorTop);
        grad.addColorStop(1, colorBottom);
        ctx.beginPath();
        const midY = h * 0.64 + yOffset;
        ctx.moveTo(0, h);
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const ratio = i / steps;
          const x = ratio * w;
          const env = Math.sin(ratio * Math.PI);
          const binIdx = Math.min(freqData.length - 1, Math.floor(ratio * 42));
          const spec = state.isPlaying ? freqData[binIdx] / 255 : 0;
          const wave =
            Math.sin(ratio * Math.PI * freqScale + t * speed) * (4 + energy * 14) +
            Math.cos(ratio * Math.PI * (freqScale * 1.7) - t * (speed * 0.72)) * (3 + spec * 12);
          ctx.lineTo(x, midY - wave * env * ampScale);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      function loop(now) {
        rafId = 0;
        if (!state.isPlaying || reducedMotion || document.hidden) {
          drawStaticLine();
          return;
        }
        const t = now * 0.001;
        ctx.clearRect(0, 0, w, h);
        let energy = 0.06;
        if (engine.getFrequencyData(freqData)) {
          let sum = 0;
          for (let i = 0; i < 48; i++) sum += freqData[i];
          energy = Math.min(1, (sum / (48 * 255)) * 1.45);
        } else {
          freqData.fill(0);
        }
        drawWave(t, energy, 'rgba(124, 196, 250, 0.22)', 'rgba(124, 196, 250, 0.0)', 1.0, 3.2, 0.9, 3);
        drawWave(t, energy, 'rgba(245, 185, 113, 0.24)', 'rgba(245, 185, 113, 0.0)', 0.82, 4.4, -1.15, 6);
        drawWave(t, energy, 'rgba(167, 139, 250, 0.14)', 'rgba(167, 139, 250, 0.0)', 0.65, 2.4, 0.6, 8);
        rafId = requestAnimationFrame(loop);
      }

      waveCtrl = {
        sync() {
          const shouldRun = state.isPlaying && !reducedMotion && !document.hidden;
          if (shouldRun && !rafId) {
            rafId = requestAnimationFrame(loop);
          } else if (!shouldRun) {
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
            drawStaticLine();
          }
        }
      };
      waveCtrl.sync();
    }

    document.addEventListener('visibilitychange', () => {
      if (particleCtrl) particleCtrl.sync();
      if (waveCtrl) waveCtrl.sync();
    });

    // ============================================================
    // Wire Events & Boot
    // ============================================================
    dom.playBtn.addEventListener('click', () => togglePlay());

    dom.masterSlider.addEventListener('input', () => {
      state.masterVol = clampPercent(dom.masterSlider.value);
      if (state.masterVol > 0 && state.isMuted) state.isMuted = false;
      state.loadedFromShare = false;
      updateMasterUI();
      saveMix();
    });

    dom.muteBtn.addEventListener('click', () => {
      state.isMuted = !state.isMuted;
      updateMasterUI();
    });

    document.querySelectorAll('.timer-btn').forEach(btn => {
      btn.addEventListener('click', () => setSleepTimer(Number(btn.dataset.minutes)));
    });

    dom.shareBtn.addEventListener('click', () => shareCurrentMix());
    if (dom.helpShareBtn) {
      dom.helpShareBtn.addEventListener('click', () => shareCleanApp());
    }

    dom.randomBtn.addEventListener('click', () => {
      const mix = {};
      const ids = TRACKS.map(t => t.id).sort(() => Math.random() - 0.5);
      const count = 2 + Math.floor(Math.random() * 3);
      ids.forEach((id, idx) => {
        mix[id] = idx < count ? 20 + Math.floor(Math.random() * 62) : 0;
      });
      state.loadedFromShare = false;
      markCustomScene();
      animateToMix(mix);
      if (!state.isPlaying) togglePlay(true);
      showToast(getAppCopy(state.lang).toastRandom);
    });

    dom.clearBtn.addEventListener('click', () => {
      const hasActive = TRACKS.some(t => state.tracks[t.id].on && state.tracks[t.id].val > 0);
      const wasPlaying = state.isPlaying;
      const prevMix = {};
      for (const t of TRACKS) prevMix[t.id] = state.tracks[t.id].on ? state.tracks[t.id].val : 0;
      const prevPreset = state.activePresetId;
      const zeroMix = {};
      for (const t of TRACKS) zeroMix[t.id] = 0;
      state.loadedFromShare = false;
      markCustomScene();
      animateToMix(zeroMix);
      if (wasPlaying) togglePlay(false);
      if (hasActive || wasPlaying) {
        showToast(getAppCopy(state.lang).toastClear, {
          onUndo: () => {
            state.activePresetId = prevPreset;
            dom.presetsGrid.querySelectorAll('.preset-card').forEach(c => {
              c.classList.toggle('active', c.dataset.preset === prevPreset);
            });
            animateToMix(prevMix);
            if (wasPlaying) togglePlay(true);
            updateHeroText();
            updateMediaSession();
            showToast(getAppCopy(state.lang).toastRestored);
          }
        });
      } else {
        showToast(getAppCopy(state.lang).toastClear);
      }
    });

    dom.ambientFxToggle.addEventListener('change', () => {
      ambientFx = dom.ambientFxToggle.checked;
      try { localStorage.setItem(STORAGE_FX, ambientFx ? '1' : '0'); } catch {}
      if (particleCtrl) particleCtrl.sync();
    });

    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });

    window.addEventListener('hashchange', () => {
      const nextMix = decodeMixHash(location.hash);
      if (!nextMix) return;
      state.loadedFromShare = true;
      state.activePresetId = nextMix.presetId;
      if (nextMix.masterVol !== null) state.masterVol = nextMix.masterVol;
      dom.presetsGrid.querySelectorAll('.preset-card').forEach(c => {
        c.classList.toggle('active', c.dataset.preset === state.activePresetId);
      });
      const target = {};
      for (const t of TRACKS) target[t.id] = nextMix.tracks[t.id].on ? nextMix.tracks[t.id].val : 0;
      updateMasterUI();
      animateToMix(target);
      updateHeroText();
      showToast(getAppCopy(state.lang).toastSharedLoaded);
    });

    window.addEventListener('keydown', e => {
      const tag = e.target && e.target.tagName;
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else dialog.showModal();
        return;
      }
      if (dialog.open) return;
      if (e.code === 'Space' && !['INPUT', 'BUTTON', 'SELECT', 'TEXTAREA', 'A'].includes(tag)) {
        e.preventDefault();
        togglePlay();
      }
    });

    buildPresetsDOM();
    buildMixerDOM();
    updateMasterUI();
    translate();
    initBackgroundParticles();
    initWaveVisualizer();

    if (sharedMix) {
      showToast(getAppCopy(state.lang).toastSharedLoaded);
    }
  })();
}
