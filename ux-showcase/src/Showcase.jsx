import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing, random, OffthreadVideo} from 'remotion';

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
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)', backgroundSize: '80px 80px', transform: `translateY(${(f * 0.6) % 80}px)`}} />
      <Caustics color={c1} />
      <Rays color={c1} />
      <Particles color={c1} />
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
    <div style={{position: 'absolute', top: 12 + w * 0.012, left: '50%', marginLeft: -w * 0.09, width: w * 0.18, height: Math.max(7, w * 0.035), borderRadius: 10, background: '#000'}} />
  </div>
);


/* ---------- FX: caustics, light rays, dust ---------- */
const Caustics = ({color}) => {
  const f = useCurrentFrame();
  const layer = (sz, sp, op, dir) => ({position: 'absolute', inset: -200, opacity: op, mixBlendMode: 'screen',
    backgroundImage: `radial-gradient(ellipse 60px 34px at 50% 50%, ${color}55, transparent 70%), radial-gradient(ellipse 40px 70px at 20% 30%, ${color}40, transparent 70%)`,
    backgroundSize: `${sz}px ${sz * 0.8}px`, transform: `translate(${Math.sin(f / sp) * 60 * dir}px, ${(f * 0.8 * dir) % sz}px) rotate(${dir * 8}deg)`, filter: 'blur(14px)'});
  return <AbsoluteFill style={{maskImage: 'radial-gradient(circle at 50% 40%, black, transparent 75%)', WebkitMaskImage: 'radial-gradient(circle at 50% 40%, black, transparent 75%)'}}>
    <div style={layer(260, 40, 0.35, 1)} /><div style={layer(190, 27, 0.25, -1)} />
  </AbsoluteFill>;
};
const Rays = ({color}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.18,
    background: `repeating-conic-gradient(from ${f * 0.25}deg at 50% -10%, ${color}00 0deg, ${color}66 4deg, ${color}00 9deg, ${color}00 18deg)`,
    maskImage: 'linear-gradient(180deg, black, transparent 80%)', WebkitMaskImage: 'linear-gradient(180deg, black, transparent 80%)'}} />;
};
const Particles = ({color, n = 70}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    {Array.from({length: n}).map((_, i) => {
      const x = random('x' + i) * 1920, sp = 0.4 + random('s' + i) * 1.6, sz = 2 + random('z' + i) * 5;
      const y = ((random('y' + i) * 1200 - f * sp) % 1200 + 1200) % 1200 - 60;
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(f / (8 + random('t' + i) * 20) + i));
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 30 + i) * 20, top: y, width: sz, height: sz, borderRadius: '50%',
        background: i % 3 ? color : '#fff', opacity: tw * 0.8, boxShadow: `0 0 ${sz * 3}px ${color}`}} />;
    })}
  </AbsoluteFill>;
};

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
          {['Website', 'Jackpot', 'Tik-Tak Wheel', 'Greyhound Racing', 'Golden Tree', 'Pascal Rewards', 'Deal or No Deal'].map((t, i) => (
            <div key={i} style={{border: `2px solid ${['#3d6bff', GOLD, PINK, '#2fd47a', '#7dff6a', '#4aa3ff', '#ffb627'][i]}`, color: '#fff', padding: '10px 26px', borderRadius: 40, fontSize: 24, fontWeight: 600}}>{t}</div>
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
  const W = 1000, H = Math.round(W * 1154 / 1233), k = W / 1233;
  const CX = 621, CY = 396, R0 = 203;
  const s = sp(f, fps, 0);
  const rot = interpolate(f, [20, 170], [0, 360 * 5], {...clamp, easing: Easing.bezier(0.15, 0.6, 0.2, 1)});
  const z = interpolate(f, [0, 120, 200, dur], [1, 1.3, 1.3, 1.05], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const r = R0 * k;
  const flash = interpolate(f, [170, 178, 195], [0, 1, 0], clamp);
  return (
    <Scene dur={dur} c1={PINK} c2="#5b3cff">
      <Label num="02 — PROMO TOOL" title="Tik-Tak Wheel" sub={'Desktop · daily spins,\nachievements, tournaments'} />
      <div style={{position: 'absolute', right: 90, top: 150, transform: `scale(${0.85 + 0.15 * s})`, opacity: s, transformOrigin: 'right top'}}>
        <Browser w={W} h={Math.min(H, 820)} title="tik-tak · promo wheel">
          <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${CX * k}px ${CY * k}px`}}>
            <Img src={staticFile('tt2_base.jpg')} style={{width: W, height: H}} />
            <div style={{position: 'absolute', left: CX * k - r * 1.075, top: CY * k - r * 1.075, width: r * 2.15, height: r * 2.15, borderRadius: '50%', background: 'radial-gradient(circle, #2a150a 88%, #1a0c06 100%)'}} />
            <Img src={staticFile('wheel2.png')} style={{position: 'absolute', left: CX * k - r, top: CY * k - r, width: 2 * r, height: 2 * r, transform: `rotate(${rot}deg)`}} />
            <div style={{position: 'absolute', left: CX * k - r, top: CY * k - r, width: 2 * r, height: 2 * r, borderRadius: '50%', boxShadow: `0 0 ${80 * flash}px ${30 * flash}px ${GOLD}`, opacity: flash}} />
          </div>
        </Browser>
      </div>
      <div style={{position: 'absolute', left: 90, top: 560, opacity: interpolate(f, [172, 185], [0, 1], clamp)}}>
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



const BLUE = '#3d6bff';
const SiteHero = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 0), t = sp(f, fps, 25);
  const z = interpolate(f, [0, dur], [1.15, 1], {easing: Easing.out(Easing.cubic)});
  return (
    <Scene dur={dur} c1={BLUE} c2={GOLD}>
      <Label num="00 — WEBSITE" title={'pascal\ngaming.com'} sub={'Online casino games provider\nfor every market'} color={BLUE} />
      <div style={{position: 'absolute', right: 80, top: 190, opacity: s, transform: `translateX(${(1 - s) * 200}px)`}}>
        <Browser w={1180} h={620} title="www.pascalgaming.com">
          <Img src={staticFile('site_hero.jpg')} style={{width: 1180, height: 620, objectFit: 'cover', transform: `scale(${z})`}} />
          <div style={{position: 'absolute', left: 40, bottom: 40, opacity: t, transform: `translateY(${(1 - t) * 40}px)`}}>
            <div style={{display: 'inline-block', background: GOLD, color: '#000', fontWeight: 900, fontSize: 22, padding: '8px 20px', transform: 'skewX(-12deg)'}}>NEW RELEASE</div>
            <div style={{color: '#fff', fontSize: 64, fontWeight: 900, textShadow: '0 4px 20px rgba(0,0,0,.8)'}}>AVINHO RIO</div>
          </div>
        </Browser>
      </div>
    </Scene>
  );
};

const SiteScroll = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 0);
  return (
    <Scene dur={dur} c1={BLUE} c2={GOLD}>
      <Label num="00 — WEBSITE" title="Walkthrough" sub={'Full homepage\nwebflow · responsive'} color={BLUE} />
      <div style={{position: 'absolute', right: 80, top: 250, opacity: s, transform: `scale(${0.9 + 0.1 * s})`, transformOrigin: 'right center'}}>
        <Browser w={1150} h={647} title="www.pascalgaming.com">
          <OffthreadVideo src={staticFile('site_scroll.mp4')} muted style={{width: 1150, height: 647}} />
        </Browser>
      </div>
    </Scene>
  );
};

const Counter = ({to, label, delay}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = interpolate(f, [delay, delay + 45], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const s = sp(f, fps, delay);
  return (
    <div style={{textAlign: 'center', width: 560, transform: `scale(${0.6 + 0.4 * s})`, opacity: s}}>
      <div style={{fontSize: 160, fontWeight: 900, color: '#fff', lineHeight: 1, textShadow: `0 0 40px ${BLUE}88`}}>{Math.round(to * p)}<span style={{color: GOLD}}>+</span></div>
      <div style={{fontSize: 30, color: '#b9bfd6', letterSpacing: 5, marginTop: 20, textTransform: 'uppercase'}}>{label}</div>
    </div>
  );
};
const SiteStats = ({dur}) => (
  <Scene dur={dur} c1={BLUE} c2={GOLD}>
    <Label num="00 — WEBSITE" title="By the numbers" color={BLUE} />
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 120}}>
      <Counter to={130} label="Multilingual games" delay={15} />
      <Counter to={1000} label="Casino brands" delay={28} />
      <Counter to={20} label="Languages" delay={41} />
    </AbsoluteFill>
  </Scene>
);

const SiteGames = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return (
    <Scene dur={dur} c1={BLUE} c2={GOLD}>
      <Label num="00 — WEBSITE" title="Featured games" sub="Slots · crash · instant" color={BLUE} align="right" />
      <div style={{position: 'absolute', top: 300, left: 90, display: 'grid', gridTemplateColumns: 'repeat(4, 300px)', gap: 30}}>
        {Array.from({length: 8}).map((_, i) => {
          const k = sp(f, fps, 10 + i * 5, {damping: 12});
          const hov = Math.sin((f - i * 10) / 18) * 6;
          return <Img key={i} src={staticFile(`site_game${i}.jpg`)} style={{width: 300, height: 300, borderRadius: 22, objectFit: 'cover',
            transform: `translateY(${(1 - k) * 500 + hov}px) rotate(${(1 - k) * (i % 2 ? 20 : -20)}deg)`, opacity: k,
            boxShadow: `0 20px 50px rgba(0,0,0,.6), 0 0 0 3px ${GOLD}40`}} />;
        })}
      </div>
    </Scene>
  );
};

const SitePartners = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <Scene dur={dur} c1={BLUE} c2={GOLD}>
      <Label num="00 — WEBSITE" title="Trusted by operators" sub="Integrated with leading platforms" color={BLUE} />
      <div style={{position: 'absolute', top: 560, left: 0, display: 'flex', transform: `translateX(${-f * 9}px) rotate(-2deg)`}}>
        {[0, 1, 2].map((k) => <Img key={k} src={staticFile('site_partners.jpg')} style={{height: 220}} />)}
      </div>
    </Scene>
  );
};

const Chapter = ({dur, num, title, color}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = sp(f, fps, 3, {damping: 12});
  return (
    <Scene dur={dur} c1={color} c2={color}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{color, fontSize: 40, fontWeight: 800, letterSpacing: 16, opacity: s}}>{num}</div>
        <div style={{color: '#fff', fontSize: 140, fontWeight: 900, textTransform: 'uppercase', transform: `scale(${0.8 + 0.2 * s})`, opacity: s, textShadow: `0 0 50px ${color}88`}}>{title}</div>
        <div style={{height: 8, width: 200 * s, background: color, borderRadius: 4, marginTop: 10}} />
      </AbsoluteFill>
    </Scene>
  );
};
const ch = (num, title, color) => ({dur}) => <Chapter dur={dur} num={num} title={title} color={color} />;

const TREE = '#7dff6a';
const TreeGrow = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const start = 25, step = 30;
  const lvl = Math.max(0, Math.min(7, Math.floor((f - start) / step)));
  const PW = 400, PH = 711;
  const ps = sp(f, fps, 0);
  const glow = 0.3 + lvl / 7 * 0.7;
  const local = (f - start) % step;
  const coins = Math.round(interpolate(f, [start, start + step * 8], [1000, 435730], {...clamp, easing: Easing.in(Easing.quad)}));
  return (
    <Scene dur={dur} c1={GOLD} c2={TREE}>
      <Label num="04 — TAP-TO-EARN" title={'Golden\nTree'} sub={'Tap, grow, earn\n8 evolution stages'} />
      <div style={{position: 'absolute', left: 960 - 500, top: 540 - 500, width: 1000, height: 1000, borderRadius: '50%',
        background: `radial-gradient(circle, ${GOLD}${Math.round(glow * 120).toString(16).padStart(2, '0')}, transparent 60%)`, transform: `scale(${1 + Math.sin(f / 10) * 0.03})`}} />
      <div style={{position: 'absolute', left: 960 - (PW + 24) / 2, top: 540 - (PH + 24) / 2, transform: `scale(${0.8 + 0.2 * ps})`, opacity: ps}}>
        <div style={{position: 'relative', width: PW + 24, height: PH + 24}}>
          {Array.from({length: 8}).map((_, i) => {
            const t = f - start - i * step;
            const o = i === 0 ? (f < start + step ? 1 : interpolate(t, [step, step + 8], [1, 0], clamp)) : interpolate(t, [0, 8, step, step + 8], [0, 1, 1, i === 7 ? 1 : 0], clamp);
            return <div key={i} style={{position: 'absolute', inset: 0, opacity: o}}><Phone src={`tree${i}.png`} w={PW} h={PH} glow={GOLD} /></div>;
          })}
          {f > start && Array.from({length: 3}).map((_, k) => {
            const lt = local - k * 6; if (lt < 0) return null;
            const r = lt * 9; const o = interpolate(lt, [0, 22], [0.9, 0], clamp);
            return <div key={k} style={{position: 'absolute', left: (PW + 24) / 2 - r, top: (PH + 24) * 0.48 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', border: `3px solid ${GOLD}`, opacity: o}} />;
          })}
          {f > start && Array.from({length: 4}).map((_, k) => {
            const lt = local; const dx = (random('dx' + k + lvl) - 0.5) * 220;
            return <div key={'c' + k} style={{position: 'absolute', left: (PW + 24) / 2 + dx - 30, top: (PH + 24) * 0.45 - lt * 6 - k * 20, color: GOLD, fontWeight: 900, fontSize: 40,
              opacity: interpolate(lt, [0, 4, 24, 30], [0, 1, 1, 0], clamp), textShadow: `0 0 16px ${GOLD}`}}>+2</div>;
          })}
          <div style={{position: 'absolute', left: (PW + 24) / 2 + 60, top: (PH + 24) * 0.62, fontSize: 70, opacity: f > start ? interpolate(local, [0, 4, 14], [0, 1, 0], clamp) : 0, transform: `scale(${1 - local / 30})`}}>👆</div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 110, top: 380, textAlign: 'right', opacity: ps}}>
        <div style={{color: '#a9a9c0', fontSize: 26, letterSpacing: 6}}>LEVEL</div>
        <div style={{color: '#fff', fontSize: 120, fontWeight: 900, lineHeight: 1}}>{lvl + 1}<span style={{color: '#666', fontSize: 60}}>/8</span></div>
        <div style={{width: 340, height: 14, borderRadius: 7, background: '#222', marginTop: 20, marginLeft: 'auto', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${((lvl + Math.min(1, Math.max(0, local / step))) / 8) * 100}%`, background: `linear-gradient(90deg, ${TREE}, ${GOLD})`, boxShadow: `0 0 20px ${GOLD}`}} />
        </div>
        <div style={{color: GOLD, fontSize: 54, fontWeight: 900, marginTop: 36, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 24px ${GOLD}88`}}>🪙 {coins.toLocaleString('en-US')}</div>
      </div>
    </Scene>
  );
};

const TreeEvolution = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const W = 176, H = 313;
  const sweep = interpolate(f, [40, 120], [-400, 2300], clamp);
  return (
    <Scene dur={dur} c1={GOLD} c2={TREE}>
      <Label num="04 — TAP-TO-EARN" title="Evolution" sub="Seed → Diamond tree" align="right" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 22}}>
        {Array.from({length: 8}).map((_, i) => {
          const k = sp(f, fps, 8 + i * 5, {damping: 12});
          return <div key={i} style={{transform: `translateY(${(1 - k) * 200 - i * 14 + Math.sin((f + i * 8) / 18) * 6}px) scale(${0.9 + 0.1 * k})`, opacity: k}}>
            <Phone src={`tree${i}.png`} w={W} h={H} glow={i > 4 ? GOLD : TREE} />
          </div>;
        })}
      </div>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: sweep, width: 220, background: 'linear-gradient(90deg, transparent, rgba(255,230,150,.35), transparent)', transform: 'skewX(-18deg)', mixBlendMode: 'screen'}} />
    </Scene>
  );
};


const KeyScreens = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const items = [['01', 'Onboarding reward'], ['07', 'Golden Tree card'], ['10', 'Energy limit boost'], ['11', 'Multitap boost'], ['16', 'Daily reward'], ['18', 'Diamond level']];
  const per = 42;
  const pos = interpolate(f, [20, 20 + per * (items.length - 1)], [0, items.length - 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const W = 380, H = 674;
  const cur = Math.round(pos);
  const s = sp(f, fps, 0);
  return (
    <Scene dur={dur} c1={GOLD} c2={TREE}>
      <Label num="04 — TAP-TO-EARN" title="Key screens" sub="Boosts · rewards · progression" />
      <AbsoluteFill style={{perspective: 1800, opacity: s}}>
        {items.map(([n], i) => {
          const d = i - pos, ad = Math.abs(d);
          const x = 960 + Math.sign(d) * Math.min(ad, 3) * 300 - (W + 24) / 2 + 120;
          return <div key={i} style={{position: 'absolute', left: x, top: 230 + ad * 18, zIndex: 100 - Math.round(ad * 10),
            transform: `rotateY(${-Math.max(-1, Math.min(1, d)) * 38}deg) scale(${1 - Math.min(ad, 2) * 0.16})`, opacity: interpolate(ad, [0, 2.5, 3.2], [1, 0.75, 0], clamp),
            filter: `brightness(${1 - Math.min(ad, 1) * 0.45})`}}>
            <Phone src={`flow${n}.png`} w={W} h={H} glow={ad < 0.5 ? GOLD : '#000'} />
          </div>;
        })}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 90, bottom: 110, color: '#fff', fontSize: 46, fontWeight: 800}}>
        <span style={{color: GOLD, marginRight: 18}}>{String(cur + 1).padStart(2, '0')}</span>{items[cur][1]}
      </div>
    </Scene>
  );
};

const TreeFlow = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const rows = [Array.from({length: 12}, (_, i) => i), Array.from({length: 11}, (_, i) => i + 12)];
  const s = sp(f, fps, 0);
  return (
    <Scene dur={dur} c1={GOLD} c2={TREE}>
      <Label num="04 — TAP-TO-EARN" title="Complete flow" sub="23 screens · onboarding, boosts, tasks, settings" />
      <AbsoluteFill style={{perspective: 1600, top: 140}}>
        <div style={{transform: `rotateX(22deg) rotateZ(-4deg) scale(${0.9 + 0.1 * s})`, opacity: s, marginTop: 90}}>
          {rows.map((r, ri) => (
            <div key={ri} style={{display: 'flex', gap: 26, marginBottom: 30, transform: `translateX(${ri ? -1400 + f * 4 : -f * 4}px)`}}>
              {[...r, ...r].map((n, j) => <Phone key={j} src={`flow${String(n).padStart(2, '0')}.png`} w={210} h={373} glow={GOLD} />)}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};


const RW = '#4aa3ff';
const RewardsCards = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const order = [4, 0, 1, 2, 3]; const names = ['Locked', 'Active', 'In progress', 'Claim', 'Completed'];
  const step = 34;
  const stateAt = (j) => Math.max(0, Math.min(4, Math.floor((f - 20 - j * 14) / step)));
  const CW = 580, CH = Math.round(CW * 250 / 911);
  return (
    <Scene dur={dur} c1={RW} c2={GOLD}>
      <Label num="05 — LOYALTY" title={'Level\nrewards'} sub={'4 levels × 5 states\nlocked → claim → completed'} color={RW} />
      <div style={{position: 'absolute', right: 90, top: 330, display: 'grid', gridTemplateColumns: `repeat(2, ${CW}px)`, gap: '64px 40px'}}>
        {[0, 1, 2, 3].map((j) => {
          const k = sp(f, fps, 5 + j * 6);
          const st = stateAt(j);
          const local = f - 20 - j * 14 - st * step;
          return (
            <div key={j} style={{position: 'relative', width: CW, height: CH, opacity: k, transform: `translateY(${(1 - k) * 120}px) scale(${st === 3 ? 1 + Math.sin(f / 4) * 0.015 : 1})`}}>
              {order.map((o, i) => (
                <Img key={i} src={staticFile(`card${j}_${o}.png`)} style={{position: 'absolute', inset: 0, width: CW, height: CH,
                  opacity: i === st ? interpolate(local, [0, 8], [i === 0 ? 1 : 0, 1], clamp) : (i === st - 1 ? interpolate(local, [0, 8], [1, 0], clamp) : 0)}} />
              ))}
              {st === 4 && <div style={{position: 'absolute', inset: 0, borderRadius: 16, boxShadow: `0 0 ${interpolate(local, [0, 6, 30], [0, 60, 20], clamp)}px ${GOLD}`}} />}
              <div style={{position: 'absolute', left: 0, top: CH + 6, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: st === 3 ? GOLD : '#9aa3c0'}}>{names[st].toUpperCase()}</div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const PhoneFlow = ({dur, screens, steps, num, title, sub, color, finalLabel, finalValue, unit = 'USD', valueSize = 80}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const n = screens.length, start = 20, step = Math.floor((dur - 60) / n);
  const idx = Math.max(0, Math.min(n - 1, Math.floor((f - start) / step)));
  const PW = 380, PH = 676; const ps = sp(f, fps, 0);
  const val = interpolate(f, [start + step * (n - 1), start + step * (n - 1) + 35], [0, finalValue], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <Scene dur={dur} c1={color} c2={GOLD}>
      <Label num={num} title={title} sub={sub} color={color} />
      <div style={{position: 'absolute', left: 120, top: 450}}>
        {steps.map((t, i) => {
          const on = i === idx;
          return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 24, opacity: on ? 1 : 0.35, transform: `translateX(${on ? 16 : 0}px)`}}>
            <div style={{width: 50, height: 50, borderRadius: 25, border: `3px solid ${on ? color : '#555'}`, background: on ? color : 'transparent', color: on ? '#000' : '#888', fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{color: '#fff', fontSize: 34, fontWeight: 700}}>{t}</div>
          </div>;
        })}
      </div>
      <div style={{position: 'absolute', left: 960 - (PW + 24) / 2 + 40, top: 540 - (PH + 24) / 2 + 20, transform: `scale(${0.8 + 0.2 * ps})`, opacity: ps}}>
        <div style={{position: 'relative', width: PW + 24, height: PH + 24}}>
          {screens.map((src, i) => {
            const t = f - start - i * step;
            const o = i === 0 ? (f < start + step ? 1 : interpolate(t, [step, step + 10], [1, 0], clamp)) : interpolate(t, [0, 10, step, step + 10], [0, 1, 1, i === n - 1 ? 1 : 0], clamp);
            return <div key={i} style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${interpolate(t, [0, 12], [1.06, 1], clamp)})`}}><Phone src={src} w={PW} h={PH} glow={color} /></div>;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', right: 110, top: 480, textAlign: 'right', opacity: interpolate(f, [start + step * (n - 1), start + step * (n - 1) + 10], [0, 1], clamp)}}>
        <div style={{color: '#a9a9c0', fontSize: 28, letterSpacing: 6}}>{finalLabel}</div>
        <div style={{color: GOLD, fontSize: valueSize, fontWeight: 900, textShadow: `0 0 30px ${GOLD}99`}}>{val.toLocaleString('en-US', {maximumFractionDigits: 0})} {unit}</div>
      </div>
    </Scene>
  );
};
const RewardsFlow = ({dur}) => <PhoneFlow dur={dur} screens={['rw0.png', 'rw1.png', 'rw2.png', 'rw3.png', 'rw4.png']}
  steps={['Unlock rewards', 'Track progress', 'Read the rules', 'Get free spins', 'Collect the win']}
  num="05 — LOYALTY" title="Pascal Rewards" sub="Player journey" color={RW} finalLabel="YOU HAVE WON" finalValue={10500} />;


const DND = '#ffb627';
const DealHero = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const order = [0, 1, 4, 2, 3]; const W = 290, H = 516;
  return (
    <Scene dur={dur} c1={DND} c2="#2f5bff">
      <Label num="06 — INSTANT GAME" title={'Deal or\nNo Deal'} sub={'Mobile game · wheel, safes\nand big wins'} color={DND} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {[0, 1].map((k) => (
          <ellipse key={k} cx={1130} cy={830} rx={640 - k * 90} ry={120 - k * 20} fill="none" stroke={DND} strokeWidth={4 - k}
            strokeDasharray="700 260" strokeDashoffset={-f * (8 + k * 5)} opacity={interpolate(f, [10, 40], [0, 0.9], clamp)} style={{filter: `drop-shadow(0 0 12px ${DND})`}} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 560, top: 230, perspective: 1600, width: 1200, height: 700}}>
        {order.map((src, i) => {
          const k = sp(f, fps, 10 + i * 6, {damping: 13});
          const off = i - 2;
          return <div key={i} style={{position: 'absolute', left: 570 + off * 255 - (W + 24) / 2, top: 0 + Math.abs(off) * 30 + Math.sin((f + i * 15) / 22) * 10 + (1 - k) * 600,
            transform: `rotateY(${-off * 12}deg) rotateZ(${off * 4}deg) scale(${1 - Math.abs(off) * 0.06})`, zIndex: 10 - Math.abs(off), opacity: k}}>
            <Phone src={`dnd${src}.jpg`} w={W} h={H} glow={DND} />
          </div>;
        })}
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{position: 'absolute', left: [560, 1700, 640, 1760][i], top: [300, 380, 760, 820][i] + Math.sin(f / 15 + i) * 18, width: 56, height: 56, borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, #fff6c8, ${DND} 45%, #8a5a00)`, boxShadow: `0 0 30px ${DND}`, transform: `rotateY(${f * 6 + i * 40}deg)`}} />
      ))}
    </Scene>
  );
};

const DealWheel = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const W = 440, k = W / 720, H = Math.round(1280 * k);
  const s = sp(f, fps, 0);
  const rot = interpolate(f, [25, 175], [0, 360 * 4 + 0], {...clamp, easing: Easing.bezier(0.15, 0.6, 0.2, 1)});
  const flash = interpolate(f, [175, 183, 205], [0, 1, 0], clamp);
  const r = 173 * k, rs = 57 * k;
  const z = interpolate(f, [0, 90], [1, 1.04], clamp);
  return (
    <Scene dur={dur} c1={DND} c2="#2f5bff">
      <Label num="06 — INSTANT GAME" title="Spin to upgrade" sub={'Wheel upgrades your choice\nbefore the big reveal'} color={DND} />
      <div style={{position: 'absolute', left: 1080 - (W + 24) / 2, top: 540 - (H + 24) / 2, opacity: s, transform: `scale(${(0.85 + 0.15 * s) * z})`}}>
        <div style={{position: 'relative'}}>
          <Phone src="dnd1.jpg" w={W} h={H} glow={DND} />
          <div style={{position: 'absolute', left: 12, top: 12, width: W, height: H, borderRadius: 36, overflow: 'hidden'}}>
            <Img src={staticFile('dnd_wheel.png')} style={{position: 'absolute', left: 361 * k - r, top: 547 * k - r, width: 2 * r, height: 2 * r, transform: `rotate(${rot}deg)`}} />
            <Img src={staticFile('dnd_spin.png')} style={{position: 'absolute', left: 361 * k - rs, top: 547 * k - rs, width: 2 * rs, height: 2 * rs, transform: `scale(${1 + flash * 0.12})`}} />
            <div style={{position: 'absolute', left: 361 * k - 11, top: 547 * k - r - 6, width: 0, height: 0, borderLeft: '11px solid transparent', borderRight: '11px solid transparent', borderTop: `22px solid ${DND}`, filter: `drop-shadow(0 0 6px ${DND})`}} />
            <div style={{position: 'absolute', left: 361 * k - r, top: 547 * k - r, width: 2 * r, height: 2 * r, borderRadius: '50%', boxShadow: `0 0 ${70 * flash}px ${26 * flash}px ${DND}`, opacity: flash}} />
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 140, top: 470, opacity: interpolate(f, [178, 192], [0, 1], clamp), transform: `scale(${interpolate(f, [178, 192], [0.6, 1], clamp)})`}}>
        <div style={{background: DND, color: '#000', fontWeight: 900, fontSize: 54, padding: '16px 36px', borderRadius: 60, boxShadow: `0 0 50px ${DND}`}}>+50K</div>
      </div>
    </Scene>
  );
};
const DealFlow = ({dur}) => <PhoneFlow dur={dur} screens={['dnd0.jpg', 'dnd1.jpg', 'dnd2.jpg', 'dnd3.jpg', 'dnd4.jpg']}
  steps={['Loading screen', 'Spin the wheel', 'Collect the cases', 'Choose your safe', 'You win!']}
  num="06 — INSTANT GAME" title="Game flow" sub="From loading to the jackpot" color={DND} finalLabel="YOU WIN" finalValue={1234567890} unit="AMD" valueSize={58} />;

const Wall = ({dur}) => {
  const f = useCurrentFrame();
  const cols = [
    ['jp1.png', 'tt2_base.jpg', 'jp4.png', 'grey.png'],
    ['tt_m0.png', 'dnd4.jpg', 'tt2_base.jpg', 'jp6.png'],
    ['tree7.png', 'rw4.png', 'jp0.png', 'tree3.png'],
    ['tt2_base.jpg', 'rw1.png', 'tt_m1.png', 'rw3.png'],
    ['jp6.png', 'site_hero.jpg', 'grey.png', 'site_game2.jpg'],
    ['dnd2.jpg', 'tree6.png', 'tt2_base.jpg', 'dnd0.jpg'],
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

const plan = [[Intro, 120], [ch('00', 'Website', '#3d6bff'), 70], [SiteHero, 150], [SiteScroll, 290], [SiteStats, 130], [SiteGames, 170], [SitePartners, 110], [ch('01', 'Jackpot', GOLD), 70], [JackpotFan, 180], [JackpotFlow, 285], [JackpotDetails, 150], [ch('02', 'Tik-Tak Wheel', PINK), 70], [TikTakDesktop, 290], [TikTakMobile, 210], [ch('03', 'Greyhound Racing', '#2fd47a'), 70], [Greyhound, 200], [ch('04', 'Golden Tree', '#7dff6a'), 70], [TreeGrow, 300], [TreeEvolution, 165], [KeyScreens, 290], [TreeFlow, 195], [ch('05', 'Pascal Rewards', '#4aa3ff'), 70], [RewardsCards, 230], [RewardsFlow, 300], [ch('06', 'Deal or No Deal', '#ffb627'), 70], [DealHero, 200], [DealWheel, 240], [DealFlow, 300], [Wall, 165], [Outro, 140]];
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
