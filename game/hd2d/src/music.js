// Background music, composed for the game and played live with Web Audio (no files needed).
// Each part of the home has its own mood; the music follows the cat from room to room.
//   cozy    - living room, kitchen, hall: a warm, swinging electric-piano tune
//   sleepy  - the bedrooms: the same song as a slow music box
//   bubbles - the bathrooms: soft plucks with little bubbles
//   party   - after the birthday song: brighter and faster, with a beat
// If a file called music.mp3 sits next to the game, the menu also offers "Our song".

const N = m => 440 * Math.pow(2, (m - 69) / 12);
// eight bars in F major: chord tones (midi) and an original melody ([note, beats], null = rest)
const BARS = [
  { ch: [53, 57, 60, 64], mel: [[69, 1], [72, 1], [76, 1.5], [74, .5]] },          // Fmaj7
  { ch: [57, 60, 64, 67], mel: [[72, 2], [69, 1], [67, 1]] },                       // Am7
  { ch: [58, 62, 65, 69], mel: [[65, 1], [67, .5], [69, .5], [70, 1], [74, 1]] },   // Bbmaj7
  { ch: [60, 64, 67, 70], mel: [[72, 3], [null, 1]] },                              // C7
  { ch: [53, 57, 60, 64], mel: [[77, 1], [76, .5], [74, .5], [72, 1], [69, 1]] },   // Fmaj7
  { ch: [50, 57, 60, 65], mel: [[74, 1.5], [72, .5], [69, 2]] },                    // Dm7
  { ch: [55, 58, 62, 65], mel: [[70, 1], [69, 1], [67, 1], [70, 1]] },              // Gm7
  { ch: [48, 58, 64, 67], mel: [[69, 2], [67, 1], [null, 1]] },                     // C7
];
const MOODS = {
  cozy:    { bpm: 84, swing: .16, lead: 'keys', vol: 1 },
  sleepy:  { bpm: 64, swing: 0, lead: 'box', vol: 1.05, up: 12 },
  bubbles: { bpm: 76, swing: .1, lead: 'pluck', vol: .9 },
  party:   { bpm: 112, swing: .12, lead: 'keys', vol: 1.1, drums: true },
};

export function makeMusic(getAC) {
  let ac = null, out = null, lp = null, noise = null, bar = 0, next = 0, on = true, song = 'rooms', mood = 'cozy', hold = 0, audio = null, hasFile = false;
  const pref = (() => { try { return localStorage.getItem('music'); } catch (e) { return null; } })();
  if (pref === 'off') on = false;
  if (pref === 'file') song = 'file';
  fetch('music.mp3', { method: 'HEAD' }).then(r => { hasFile = r.ok && /audio|mpeg/.test(r.headers.get('content-type') || ''); }).catch(() => {});

  function init() {
    ac = getAC(); if (!ac) return false;
    lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 12000;
    out = ac.createGain(); out.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; out.connect(lp).connect(comp).connect(ac.destination);   // louder on a phone speaker, without clipping
    noise = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    next = ac.currentTime + .3; return true;
  }
  function env(t, a, peak, dec) { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); g.connect(out); return g; }
  function osc(type, f, t, len, dest, detune = 0) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune; o.connect(dest); o.start(t); o.stop(t + len + .05); }
  const INST = {
    keys(t, m, d, v) { const g = env(t, .01, .09 * v, Math.min(2.2, d * 1.6 + .3)); osc('sine', N(m), t, d * 1.6 + .4, g); osc('triangle', N(m), t, d * 1.6 + .4, env(t, .005, .025 * v, .25), 4); },
    box(t, m, d, v) { const g = env(t, .003, .08 * v, 1.4); osc('sine', N(m), t, 1.5, g); osc('sine', N(m) * 4.01, t, .4, env(t, .002, .012 * v, .3)); },
    pluck(t, m, d, v) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(500, t + .4); f.connect(env(t, .005, .11 * v, .7)); osc('triangle', N(m), t, .8, f); },
    pad(t, m, d, v) { const g = env(t, .25, .018 * v, d + .6); osc('sine', N(m), t, d + .9, g, -4); osc('sine', N(m), t, d + .9, g, 5); },
    bass(t, m, d, v) { osc('sine', N(m), t, d, env(t, .01, .11 * v, d * .9)); },
    hat(t, v) { const s = ac.createBufferSource(); s.buffer = noise; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000; s.connect(f).connect(env(t, .002, .03 * v, .06)); s.start(t); s.stop(t + .1); },
    kick(t, v) { const o = ac.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + .15); o.connect(env(t, .003, .22 * v, .2)); o.start(t); o.stop(t + .3); },
    bubble(t, v) { const o = ac.createOscillator(); o.type = 'sine'; const f = 500 + Math.random() * 700; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.2, t + .09); o.connect(env(t, .005, .035 * v, .1)); o.start(t); o.stop(t + .15); },
  };
  // one bar, starting at time t
  function playBar(t, b, M) {
    const beat = 60 / M.bpm, sw = i => (i % 1 === .5 ? M.swing * beat : 0), up = M.up || 0, v = M.vol;
    const B = BARS[b % BARS.length];
    let at = 0;
    for (const [m, d] of B.mel) { if (m !== null) INST[M.lead](t + at * beat + sw(at), m + up, d * beat, v); at += d; }
    INST.pad(t, B.ch[1] + 12, 4 * beat, v); INST.pad(t, B.ch[3], 4 * beat, v);
    if (M.lead === 'box') { [0, 1, 2, 3].forEach(i => INST.box(t + i * beat, B.ch[i % 4] + 12, beat, v * .35)); return; }
    INST.bass(t, B.ch[0] - 12, 1.6 * beat, v); INST.bass(t + 2 * beat, B.ch[0] - (b % 2 ? 5 : 12), 1.6 * beat, v);
    for (let i = 0; i < 8; i++) {   // soft broken chords on the off-beats
      const s = i / 2; if (i % 2) INST.keys(t + s * beat + sw(s), B.ch[1 + (i >> 1) % 3], beat * .4, v * .35);
    }
    if (M.lead === 'pluck') for (let i = 0; i < 3; i++) if (Math.random() < .6) INST.bubble(t + Math.random() * 4 * beat, v);
    if (M.drums) for (let i = 0; i < 8; i++) { const s = i / 2; INST.hat(t + s * beat + sw(s), v * (i % 2 ? 1 : .6)); if (i % 4 === 0) INST.kick(t + s * beat, v); }
    else for (let i = 1; i < 8; i += 2) { const s = i / 2; INST.hat(t + s * beat + sw(s), v * .45); }
  }
  function playFile(play) {
    if (play && !audio) { audio = new Audio('music.mp3'); audio.loop = true; audio.volume = .55; }
    if (audio) play ? audio.play().catch(() => {}) : audio.pause();
  }

  return {
    // render a plan like [['cozy', 8], ['sleepy', 4]] into an OfflineAudioContext (for previews)
    preview(ctx, plan) {
      ac = ctx; lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 12000;
      out = ac.createGain(); out.gain.value = .7; out.connect(lp).connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      let t = .1, b = 0; for (const [m, n] of plan) for (let i = 0; i < n; i++) { playBar(t, b++, MOODS[m]); t += 4 * 60 / MOODS[m].bpm; }
      return t;
    },
    get label() { return !on ? 'Music: off' : song === 'file' ? 'Music: our song' : 'Music: on'; },
    // off -> on (the game's own music) -> our song (if music.mp3 is there) -> off
    cycle() {
      if (!on) { on = true; song = 'rooms'; } else if (song === 'rooms' && hasFile) song = 'file'; else on = false;
      try { localStorage.setItem('music', !on ? 'off' : song); } catch (e) { }
      if (!(on && song === 'file')) playFile(false);
      return this.label;
    },
    pause(sec) { hold = sec; },   // e.g. while the birthday song plays
    update(dt, { room, nap, party }) {
      if (!ac && !init()) return;
      if (hold > 0) hold -= dt;
      const file = on && song === 'file' && hasFile, live = on && !file && hold <= 0;
      playFile(file && hold <= 0);
      mood = party ? 'party' : /^master$/.test(room || '') ? 'sleepy' : /bath|ensuite/.test(room || '') ? 'bubbles' : 'cozy';
      const t = ac.currentTime;
      out.gain.setTargetAtTime(live ? (nap ? .6 : 1.25) : 0, t, .4);
      lp.frequency.setTargetAtTime(nap ? 900 : 12000, t, .6);
      if (!live) { next = Math.max(next, t + .1); return; }
      if (next < t) next = t + .05;
      while (next < t + .25) { const M = MOODS[mood]; playBar(next, bar, M); next += 4 * 60 / M.bpm; bar++; }
    },
  };
}
