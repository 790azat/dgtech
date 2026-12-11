import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

const BLUE = '#1f3ff0', YEL = '#ffc915', BG = '#05060b';
const font = {fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'};

// Wrap each scene with fade in/out
const Scene = ({children, dur, bg = BG}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: bg, opacity: o, overflow: 'hidden', ...font}}>{children}</AbsoluteFill>;
};

const useSpring = (delay = 0, cfg = {damping: 14}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: cfg});
};

const Title = ({text, sub, delay = 0, color = '#fff', top = 90}) => {
  const s = useSpring(delay);
  return (
    <div style={{position: 'absolute', top, width: '100%', textAlign: 'center', transform: `translateY(${(1 - s) * 40}px)`, opacity: s}}>
      <div style={{fontSize: 78, fontWeight: 900, letterSpacing: 2, color, textTransform: 'uppercase'}}>{text}</div>
      <div style={{margin: '18px auto 0', height: 8, width: 120 * s, background: YEL, borderRadius: 4, transform: 'skewX(-20deg)'}} />
      {sub && <div style={{fontSize: 32, color: color === '#fff' ? '#b9bfd6' : '#444', marginTop: 22}}>{sub}</div>}
    </div>
  );
};

const Glow = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(circle at ${50 + Math.sin(f / 40) * 15}% ${45 + Math.cos(f / 50) * 10}%, rgba(31,63,240,.45), transparent 55%)`}} />;
};

const Intro = () => {
  const f = useCurrentFrame();
  const s = useSpring(5, {damping: 10, mass: 0.8});
  const t = useSpring(30);
  return (
    <Scene dur={100}>
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 700 * s, filter: `drop-shadow(0 0 ${40 * s}px rgba(80,120,255,.6))`}} />
        <div style={{marginTop: 50, fontSize: 40, color: '#fff', letterSpacing: 10 * t, opacity: t, textTransform: 'uppercase', fontWeight: 600}}>
          Online casino games provider
        </div>
        <div style={{marginTop: 14, fontSize: 30, color: YEL, opacity: interpolate(f, [55, 75], [0, 1], {extrapolateRight: 'clamp'}), letterSpacing: 6}}>
          FOR EVERY MARKET
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Hero = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 150], [1.25, 1.02], {easing: Easing.out(Easing.cubic)});
  const s = useSpring(25);
  return (
    <Scene dur={150}>
      <Img src={staticFile('hero.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 50%, rgba(5,6,11,.92))'}} />
      <div style={{position: 'absolute', left: 110, bottom: 90, textAlign: 'left', transform: `translateY(${(1 - s) * 200}px)`, opacity: s}}>
        <div style={{display: 'inline-block', background: YEL, color: '#000', fontWeight: 900, fontSize: 30, padding: '10px 26px', transform: 'skewX(-12deg)'}}>NEW RELEASE</div>
        <div style={{color: '#fff', fontSize: 110, fontWeight: 900, marginTop: 20, lineHeight: 1}}>AVINHO RIO</div>
        <div style={{color: '#cfd6ff', fontSize: 36, marginTop: 16}}>Take off with Ronaldinho</div>
      </div>
    </Scene>
  );
};

const Counter = ({to, label, delay}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const s = useSpring(delay);
  return (
    <div style={{textAlign: 'center', width: 600, transform: `scale(${0.6 + 0.4 * s})`, opacity: s}}>
      <div style={{fontSize: 150, fontWeight: 900, color: '#fff', lineHeight: 1}}>{Math.round(to * p)}<span style={{color: YEL}}>+</span></div>
      <div style={{fontSize: 34, color: '#b9bfd6', letterSpacing: 4, marginTop: 20, textTransform: 'uppercase'}}>{label}</div>
    </div>
  );
};

const Stats = () => (
  <Scene dur={140}>
    <Glow />
    <Title text="By the numbers" />
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingTop: 80}}>
      <Counter to={130} label="Multilingual games" delay={15} />
      <Counter to={1000} label="Casino brands" delay={30} />
      <Counter to={20} label="Languages" delay={45} />
    </AbsoluteFill>
  </Scene>
);

const Games = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return (
    <Scene dur={210}>
      <Glow />
      <Title text="Featured games" top={60} />
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 340px)', gap: 36, justifyContent: 'center'}}>
        {Array.from({length: 8}).map((_, i) => {
          const s = spring({frame: f - 20 - i * 6, fps, config: {damping: 12}});
          const hover = Math.sin((f - i * 10) / 18) * 6;
          return (
            <Img key={i} src={staticFile(`game${i}.jpg`)} style={{width: 340, height: 340, borderRadius: 22, objectFit: 'cover',
              transform: `translateY(${(1 - s) * 500 + hover}px) rotate(${(1 - s) * (i % 2 ? 20 : -20)}deg) scale(${0.95 + 0.05 * s})`,
              opacity: s, boxShadow: '0 20px 50px rgba(0,0,0,.6), 0 0 0 3px rgba(255,201,21,.25)'}} />
          );
        })}
      </div>
    </Scene>
  );
};

const Panel = ({img, title, sub, dur, bg = '#fff', w = 1320, dark = false}) => {
  const f = useCurrentFrame();
  const s = useSpring(15);
  const z = interpolate(f, [0, dur], [1, 1.06]);
  return (
    <Scene dur={dur} bg={bg}>
      <Title text={title} sub={sub} color={dark ? '#fff' : '#05060b'} top={50} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingTop: 200}}>
        <Img src={staticFile(img)} style={{width: w * (0.85 + 0.15 * s), opacity: s, transform: `scale(${z})`, borderRadius: 16}} />
      </AbsoluteFill>
    </Scene>
  );
};

const Partners = () => {
  const f = useCurrentFrame();
  return (
    <Scene dur={120}>
      <Glow />
      <Title text="Trusted by top operators" sub="Integrated with leading platforms worldwide" />
      <div style={{position: 'absolute', top: 520, left: 0, display: 'flex', transform: `translateX(${-f * 9}px) rotate(-2deg)`}}>
        {[0, 1, 2].map((k) => <Img key={k} src={staticFile('partners.jpg')} style={{height: 240}} />)}
      </div>
    </Scene>
  );
};

const News = () => {
  const f = useCurrentFrame();
  const s = useSpring(15);
  return (
    <Scene dur={120} bg="#fff">
      <Title text="Latest news" color="#05060b" top={120} />
      <Img src={staticFile('news.jpg')} style={{position: 'absolute', top: 440, width: 1920, transform: `translateX(${(1 - s) * -1920}px) scale(${interpolate(f, [0, 120], [1.05, 1.12])})`}} />
    </Scene>
  );
};

const Outro = () => {
  const f = useCurrentFrame();
  const s = useSpring(5, {damping: 11});
  const b = useSpring(30);
  return (
    <Scene dur={150}>
      <Img src={staticFile('footer.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, filter: 'blur(6px)', transform: `scale(${interpolate(f, [0, 150], [1.15, 1])})`}} />
      <Glow />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 560 * s}} />
        <div style={{marginTop: 50, fontSize: 64, fontWeight: 900, color: '#fff', opacity: b}}>LET'S CONNECT</div>
        <div style={{marginTop: 36, background: BLUE, color: '#fff', fontSize: 40, fontWeight: 700, padding: '22px 60px', borderRadius: 6,
          transform: `scale(${b * (1 + Math.sin(f / 8) * 0.03)})`, boxShadow: '0 0 40px rgba(31,63,240,.7)'}}>www.pascalgaming.com</div>
      </AbsoluteFill>
    </Scene>
  );
};

const scenes = [
  [Intro, 100], [Hero, 150], [Stats, 140], [Games, 210],
  [() => <Panel img="whatwedo.jpg" title="What we do" sub="Slots · Table · Crash · Instant games" dur={140} w={1450} />, 140],
  [() => <Panel img="engagement.jpg" title="Engagement" sub="Promo tools · Branded games · Jackpots · Free spins" dur={140} w={1050} bg="#f3f6ff" />, 140],
  [Partners, 120], [News, 120], [Outro, 150],
];

export const Promo = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: BG}}>
      {scenes.map(([C, d], i) => { const el = <Sequence key={i} from={from} durationInFrames={d}><C /></Sequence>; from += d - 10; return el; })}
    </AbsoluteFill>
  );
};
