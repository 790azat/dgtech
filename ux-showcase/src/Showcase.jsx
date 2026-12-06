import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

const GOLD = '#f2c14e', PINK = '#ff2e93', BG = '#07070d';
const font = {fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const sp = (f, fps, d = 0, cfg = {damping: 14}) => spring({frame: f - d, fps, config: cfg});

const Bg = ({c1 = GOLD, c2 = PINK}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${30 + Math.sin(f / 45) * 12}% ${35 + Math.cos(f / 60) * 10}%, ${c1}33, transparent 45%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at ${72 + Math.cos(f / 50) * 10}% ${70 + Math.sin(f / 40) * 10}%, ${c2}2a, transparent 45%)`}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)', backgroundSize: '80px 80px', transform: `translateY(${(f * 0.6) % 80}px)`}} />
    </AbsoluteFill>
  );
};

const Scene = ({dur, children, c1, c2}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15, dur - 15, dur], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: o, overflow: 'hidden', ...font}}><Bg c1={c1} c2={c2} />{children}</AbsoluteFill>;
};

const Label = ({num, title, sub, color = GOLD, align = 'left'}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 8);
  return (
    <div style={{position: 'absolute', top: 70, [align]: 90, textAlign: align, opacity: s, transform: `translateX(${(1 - s) * (align === 'left' ? -80 : 80)}px)`}}>
      <div style={{color, fontSize: 24, fontWeight: 800, letterSpacing: 8}}>{num}</div>
      <div style={{color: '#fff', fontSize: 64, fontWeight: 900, lineHeight: 1.05, marginTop: 8, textTransform: 'uppercase', whiteSpace: 'pre-line'}}>{title}</div>
      <div style={{height: 5, width: 90 * s, background: color, marginTop: 18, marginLeft: align === 'right' ? 'auto' : 0, borderRadius: 3}} />
      {sub && <div style={{color: '#a9a9c0', fontSize: 26, marginTop: 16, letterSpacing: 1, whiteSpace: 'pre-line', lineHeight: 1.4}}>{sub}</div>}
    </div>
  );
};

const Phone = ({src, w = 300, h, glow = GOLD, style = {}, scroll = 0, imgH}) => (
  <div style={{width: w + 24, height: h + 24, padding: 12, borderRadius: 46, background: 'linear-gradient(145deg,#2a2a35,#0c0c12)',
    boxShadow: `0 30px 80px rgba(0,0,0,.7), 0 0 60px ${glow}40, inset 0 0 0 2px #3a3a48`, position: 'relative', ...style}}>
    <div style={{width: w, height: h, borderRadius: 36, overflow: 'hidden', position: 'relative', background: '#000'}}>
      <Img src={staticFile(src)} style={{width: w, height: imgH || h, objectFit: 'cover', transform: `translateY(${-scroll}px)`}} />
    </div>
    <div style={{position: 'absolute', top: 20, left: '50%', marginLeft: -40, width: 80, height: 18, borderRadius: 10, background: '#000'}} />
  </div>
);

/* ---------- Scenes ---------- */
const Intro = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 5, {damping: 12});
  const words = ['UI', '/', 'UX', 'DESIGN'];
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 260, opacity: s, transform: `translateY(${(1 - s) * -30}px)`, marginBottom: 40}} />
        <div style={{display: 'flex', gap: 28}}>
          {words.map((w, i) => {
            const k = sp(f, fps, 15 + i * 5, {damping: 11});
            return <div key={i} style={{fontSize: 150, fontWeight: 900, color: i === 3 ? GOLD : '#fff', transform: `translateY(${(1 - k) * 120}px)`, opacity: k, textShadow: i === 3 ? `0 0 40px ${GOLD}88` : 'none'}}>{w}</div>;
          })}
        </div>
        <div style={{fontSize: 34, color: '#c9c9db', letterSpacing: 14, marginTop: 20, opacity: interpolate(f, [45, 65], [0, 1], clamp)}}>SHOWCASE · CASINO GAMES</div>
        <div style={{marginTop: 40, display: 'flex', gap: 20, opacity: interpolate(f, [60, 80], [0, 1], clamp)}}>
          {['Jackpot', 'Tik-Tak Wheel', 'Greyhound Racing'].map((t, i) => (
            <div key={i} style={{border: `2px solid ${[GOLD, PINK, '#2fd47a'][i]}`, color: '#fff', padding: '10px 26px', borderRadius: 40, fontSize: 24, fontWeight: 600}}>{t}</div>
          ))}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const JackpotFan = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const n = 7, W = 210, H = 378;
  return (
    <Scene dur={dur}>
      <Label num="01 — MINI-GAME" title="Jackpot" sub="Full mobile flow · 7 screens" />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 170}}>
        <div style={{position: 'relative', width: 1800, height: 560, transform: `scale(${interpolate(f, [0, dur], [1, 1.07])})`}}>
          {Array.from({length: n}).map((_, i) => {
            const k = sp(f, fps, 10 + i * 5, {damping: 13});
            const off = i - 3;
            const x = 900 + off * 245 - (W + 24) / 2;
            const y = 80 + Math.abs(off) * 22 + Math.sin((f + i * 12) / 20) * 8;
            return <Phone key={i} src={`jp${i}.png`} w={W} h={H} glow={GOLD}
              style={{position: 'absolute', left: x, top: y + (1 - k) * 600, transform: `rotate(${off * 3.5 * k}deg)`, opacity: k, zIndex: 10 - Math.abs(off)}} />;
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const JackpotFlow = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const screens = [1, 2, 3, 4, 5]; const step = 46; const start = 20;
  const idx = Math.max(0, Math.min(4, Math.floor((f - start) / step)));
  const steps = ['Welcome screen', 'Pick your tiles', 'Reveal symbols', 'Match three', 'Jackpot win!'];
  const amount = interpolate(f, [start + step * 4, start + step * 4 + 40], [0, 51590468.05], {...clamp, easing: Easing.out(Easing.cubic)});
  const PW = 380, PH = 684;
  const ps = sp(f, fps, 0);
  return (
    <Scene dur={dur}>
      <Label num="01 — MINI-GAME" title="Player journey" sub="From welcome to the big win" />
      <div style={{position: 'absolute', left: 120, top: 430}}>
        {steps.map((t, i) => {
          const on = i === idx && f >= start;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 26, opacity: on ? 1 : 0.35, transform: `translateX(${on ? 16 : 0}px)`}}>
              <div style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${on ? GOLD : '#555'}`, background: on ? GOLD : 'transparent', color: on ? '#000' : '#888', fontWeight: 900, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{color: '#fff', fontSize: 36, fontWeight: 700}}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 960 - (PW + 24) / 2, top: 1080 / 2 - (PH + 24) / 2 + 20, transform: `scale(${0.8 + 0.2 * ps})`, opacity: ps}}>
        <div style={{position: 'relative', width: PW + 24, height: PH + 24}}>
          {screens.map((s, i) => {
            const t = f - start - i * step;
            const o = i === 0 ? (f < start + step ? 1 : interpolate(t, [step, step + 10], [1, 0], clamp)) : interpolate(t, [0, 10, step, step + 10], [0, 1, 1, i === 4 ? 1 : 0], clamp);
            const sc = interpolate(t, [0, 12], [1.06, 1], clamp);
            return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${sc})`}}><Phone src={`jp${s}.png`} w={PW} h={PH} glow={GOLD} /></div>;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', right: 110, top: 470, textAlign: 'right', opacity: interpolate(f, [start + step * 4, start + step * 4 + 10], [0, 1], clamp)}}>
        <div style={{color: '#a9a9c0', fontSize: 28, letterSpacing: 6}}>WIN AMOUNT</div>
        <div style={{color: GOLD, fontSize: 76, fontWeight: 900, textShadow: `0 0 30px ${GOLD}99`, fontVariantNumeric: 'tabular-nums'}}>
          ${amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
        </div>
      </div>
    </Scene>
  );
};

const JackpotDetails = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const a = sp(f, fps, 5), b = sp(f, fps, 15);
  return (
    <Scene dur={dur}>
      <Label num="01 — MINI-GAME" title="Winners & popups" sub="Jackpot details · In-slot win notification" align="right" />
      <div style={{position: 'absolute', left: 260, top: 170, perspective: 1400, display: 'flex', gap: 120}}>
        <Phone src="jp0.png" w={420} h={756} style={{transform: `rotateY(${18 - 18 * a + interpolate(f, [0, dur], [14, 6])}deg) translateY(${(1 - a) * 300}px)`, opacity: a}} />
        <Phone src="jp6.png" w={420} h={756} glow={PINK} style={{transform: `rotateY(${-14 + interpolate(f, [0, dur], [0, 8])}deg) translateY(${(1 - b) * 300 + 60}px)`, opacity: b}} />
      </div>
    </Scene>
  );
};

const Browser = ({children, w, h, title = 'tik-tak'}) => (
  <div style={{width: w, borderRadius: 18, overflow: 'hidden', background: '#16161f', boxShadow: '0 40px 100px rgba(0,0,0,.75), 0 0 80px rgba(255,46,147,.25), inset 0 0 0 1px #333'}}>
    <div style={{height: 44, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', background: '#1d1d28'}}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
      <div style={{marginLeft: 20, flex: 1, height: 26, borderRadius: 13, background: '#2a2a38', color: '#8a8aa0', fontSize: 15, display: 'flex', alignItems: 'center', paddingLeft: 16}}>{title}</div>
    </div>
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden'}}>{children}</div>
  </div>
);

const TikTakDesktop = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const W = 1120, H = Math.round(W * 1515 / 1866), k = W / 1866;
  const s = sp(f, fps, 0);
  // spin wheel: accelerate then ease out
  const rot = interpolate(f, [20, 170], [0, 360 * 5 + 22.5], {...clamp, easing: Easing.bezier(0.15, 0.6, 0.2, 1)});
  const z = interpolate(f, [0, 120, 200, dur], [1, 1.35, 1.35, 1.05], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const sw = interpolate(f, [200, 220], [0, 1], clamp);
  const r = 314 * k;
  const flash = interpolate(f, [170, 178, 195], [0, 1, 0], clamp);
  return (
    <Scene dur={dur} c1={PINK} c2="#5b3cff">
      <Label num="02 — PROMO TOOL" title="Tik-Tak Wheel" sub={'Desktop · daily spins,\nachievements, tournaments'} />
      <div style={{position: 'absolute', right: 80, top: 250, transform: `scale(${0.85 + 0.15 * s})`, opacity: s, transformOrigin: 'right top'}}>
        <Browser w={W} h={Math.min(H, 760)} title="tik-tak · promo wheel">
          <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${932 * k}px ${532 * k}px`}}>
            <Img src={staticFile('tt_d1.png')} style={{width: W, height: H}} />
            <Img src={staticFile('wheel.png')} style={{position: 'absolute', left: 932 * k - r, top: 532 * k - r, width: 2 * r, height: 2 * r, transform: `rotate(${rot}deg)`}} />
            <div style={{position: 'absolute', left: 932 * k - r, top: 532 * k - r, width: 2 * r, height: 2 * r, borderRadius: '50%', boxShadow: `0 0 ${80 * flash}px ${30 * flash}px ${GOLD}`, opacity: flash}} />
            <Img src={staticFile('tt_d2.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: sw}} />
          </div>
        </Browser>
      </div>
      <div style={{position: 'absolute', left: 90, top: 520, opacity: flash > 0 || f > 178 ? interpolate(f, [172, 185], [0, 1], clamp) : 0}}>
        <div style={{background: PINK, color: '#fff', fontWeight: 900, fontSize: 38, padding: '14px 30px', borderRadius: 50, boxShadow: `0 0 40px ${PINK}`}}>+1 000 000 AMD</div>
      </div>
    </Scene>
  );
};

const TikTakMobile = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const W = 330, H = 680, imgH = Math.round(W * 2169 / 525);
  return (
    <Scene dur={dur} c1={PINK} c2="#5b3cff">
      <Label num="02 — PROMO TOOL" title="Mobile first" sub="Daily games · Tournaments · Tik-Tak tabs" align="right" />
      <div style={{position: 'absolute', left: 110, top: 200, display: 'flex', gap: 70}}>
        {[0, 1, 2].map((i) => {
          const k = sp(f, fps, 5 + i * 8);
          const scroll = interpolate(f, [30 + i * 10, dur - 30], [0, imgH - H], {...clamp, easing: Easing.inOut(Easing.sin)});
          return <Phone key={i} src={`tt_m${i}.png`} w={W} h={H} imgH={imgH} scroll={scroll} glow={PINK}
            style={{opacity: k, transform: `translateY(${(1 - k) * 400 + (i === 1 ? -40 : 30)}px)`}} />;
        })}
      </div>
    </Scene>
  );
};

const Greyhound = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const W = 1180, H = Math.round(W * 927 / 1110);
  const s = sp(f, fps, 0);
  const z = interpolate(f, [0, dur], [1, 1.12]);
  const row = Math.floor(interpolate(f, [30, dur - 20], [0, 6], clamp)) % 6;
  // table rows in source: y 690..930 every 47 (full-screen coords) -> crop offset 125
  const ky = H / 927, kx = W / 1110;
  return (
    <Scene dur={dur} c1="#2fd47a" c2="#1f6bff">
      <Label num="03 — VIRTUAL SPORTS" title={'Greyhound\nRacing'} sub={'Live race · odds\nforecast & tricast'} />
      <div style={{position: 'absolute', right: 70, top: 110, opacity: s, transform: `translateY(${(1 - s) * 80}px)`}}>
        <Browser w={W} h={Math.min(H, 900)} title="virtual-sports · greyhounds">
          <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 30%'}}>
            <Img src={staticFile('grey.png')} style={{width: W, height: H}} />
            <div style={{position: 'absolute', left: 4 * kx, top: (673 - 125 + row * 47) * ky, width: 1100 * kx, height: 45 * ky, border: '3px solid #2fd47a', borderRadius: 6, boxShadow: '0 0 30px #2fd47a'}} />
          </div>
        </Browser>
      </div>
    </Scene>
  );
};

const Wall = ({dur}) => {
  const f = useCurrentFrame();
  const cols = [
    ['jp1.png', 'tt_d1.png', 'jp4.png', 'grey.png'],
    ['tt_m0.png', 'jp2.png', 'tt_d2.png', 'jp6.png'],
    ['jp5.png', 'grey.png', 'jp0.png', 'tt_d1.png'],
    ['tt_d2.png', 'jp3.png', 'tt_m1.png', 'jp1.png'],
    ['jp6.png', 'tt_m2.png', 'grey.png', 'jp2.png'],
    ['grey.png', 'jp4.png', 'tt_d1.png', 'jp5.png'],
  ];
  const t = interpolate(f, [0, dur], [0.4, 1]);
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{transform: `rotate(-12deg) scale(${1.45 - 0.1 * t})`, display: 'flex', flexDirection: 'row', gap: 26, justifyContent: 'center'}}>
        {cols.map((c, i) => (
          <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 26, width: 340, transform: `translateY(${(i % 2 ? -1 : 1) * (f * 3.2) - 600}px)`}}>
            {[...c, ...c].map((src, j) => <Img key={j} src={staticFile(src)} style={{width: 340, borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}} />)}
          </div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle, rgba(7,7,13,.55) 0%, rgba(7,7,13,.9) 70%)', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontSize: 110, fontWeight: 900, color: '#fff', textAlign: 'center', lineHeight: 1.05, opacity: interpolate(f, [10, 30], [0, 1], clamp)}}>
          Designed for<br /><span style={{color: GOLD}}>every screen</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Outro = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 5, {damping: 11});
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 520 * s, filter: `drop-shadow(0 0 30px ${GOLD}66)`}} />
        <div style={{marginTop: 40, color: '#fff', fontSize: 52, fontWeight: 800, letterSpacing: 6, opacity: interpolate(f, [20, 40], [0, 1], clamp)}}>UI / UX DESIGN</div>
        <div style={{marginTop: 14, color: GOLD, fontSize: 30, letterSpacing: 10, opacity: interpolate(f, [35, 55], [0, 1], clamp)}}>THANK YOU FOR WATCHING</div>
      </AbsoluteFill>
    </Scene>
  );
};

const plan = [[Intro, 120], [JackpotFan, 180], [JackpotFlow, 285], [JackpotDetails, 150], [TikTakDesktop, 290], [TikTakMobile, 210], [Greyhound, 200], [Wall, 165], [Outro, 140]];
const OV = 15;
export const TOTAL = plan.reduce((a, [, d]) => a + d, 0) - OV * (plan.length - 1);
export const Showcase = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: BG}}>
      {plan.map(([C, d], i) => { const el = <Sequence key={i} from={from} durationInFrames={d}><C dur={d} /></Sequence>; from += d - OV; return el; })}
    </AbsoluteFill>
  );
};
