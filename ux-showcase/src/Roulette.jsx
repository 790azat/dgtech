import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing, random} from 'remotion';

const PINK = '#ff2e93', GOLD = '#f5c35b', VIOLET = '#6b3cff';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// rotation timeline (degrees) — idle drift, wind-up, fast spin, ease-out stop
export const SPIN_START = 45, SPIN_END = 255;
const TOTAL_ROT = 360 * 7;
export const rotation = (f) => {
  const idle = f * 0.25;
  if (f < SPIN_START) return idle - interpolate(f, [SPIN_START - 15, SPIN_START], [0, 12], {...clamp, easing: Easing.inOut(Easing.sin)});
  const p = interpolate(f, [SPIN_START, SPIN_END], [0, 1], clamp);
  const e = 1 - Math.pow(1 - p, 3.2);
  const base = SPIN_START * 0.25 - 12;
  return base + e * (TOTAL_ROT - base) + (f > SPIN_END ? Math.sin((f - SPIN_END) / 4) * 1.5 * Math.exp(-(f - SPIN_END) / 12) : 0);
};

const Bg = ({hit}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#06040c'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${PINK}${hit > 0.05 ? '66' : '38'}, transparent 55%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at ${30 + Math.sin(f / 50) * 10}% ${25 + Math.cos(f / 60) * 8}%, ${VIOLET}44, transparent 45%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at ${70 + Math.cos(f / 45) * 10}% ${78 + Math.sin(f / 55) * 8}%, ${PINK}30, transparent 45%)`}} />
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.22 + hit * 0.35,
        background: `repeating-conic-gradient(from ${f * 0.6}deg at 50% 50%, ${GOLD}00 0deg, ${GOLD}55 3deg, ${GOLD}00 8deg, ${GOLD}00 15deg)`,
        maskImage: 'radial-gradient(circle, black 20%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 20%, transparent 70%)'}} />
      {Array.from({length: 90}).map((_, i) => {
        const x = random('x' + i) * width, sp = 0.4 + random('s' + i) * 1.8, sz = 2 + random('z' + i) * 5;
        const y = ((random('y' + i) * (height + 120) - f * sp) % (height + 120) + height + 120) % (height + 120) - 60;
        const tw = 0.3 + 0.7 * Math.abs(Math.sin(f / (8 + random('t' + i) * 20) + i));
        return <div key={i} style={{position: 'absolute', left: x + Math.sin(f / 30 + i) * 20, top: y, width: sz, height: sz, borderRadius: '50%',
          background: i % 3 ? GOLD : PINK, opacity: tw * 0.75, boxShadow: `0 0 ${sz * 3}px ${i % 3 ? GOLD : PINK}`}} />;
      })}
    </AbsoluteFill>
  );
};

const Burst = ({start, size}) => {
  const f = useCurrentFrame();
  const t = f - start; if (t < 0) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
      {[0, 1, 2].map((k) => {
        const lt = t - k * 7; if (lt < 0) return null;
        const r = size * 0.5 + lt * 18;
        return <div key={k} style={{position: 'absolute', width: 2 * r, height: 2 * r, borderRadius: '50%', border: `${6 - k * 1.5}px solid ${k === 1 ? PINK : GOLD}`,
          opacity: interpolate(lt, [0, 40], [0.9, 0], clamp), boxShadow: `0 0 30px ${k === 1 ? PINK : GOLD}`}} />;
      })}
      {Array.from({length: 70}).map((_, i) => {
        const a = random('a' + i) * Math.PI * 2, v = 10 + random('v' + i) * 22;
        const d = v * t - 0.12 * t * t * random('g' + i);
        const x = Math.cos(a) * (size * 0.45 + d), y = Math.sin(a) * (size * 0.45 + d) + 0.15 * t * t;
        const coin = i % 4 === 0;
        const w = coin ? 34 : 10 + random('w' + i) * 10, h = coin ? 34 : 18 + random('h' + i) * 8;
        return <div key={i} style={{position: 'absolute', width: w, height: h, borderRadius: coin ? '50%' : 3,
          background: coin ? `radial-gradient(circle at 35% 35%, #fff6c8, ${GOLD} 45%, #8a5a00)` : [GOLD, PINK, '#fff', VIOLET][i % 4],
          transform: `translate(${x}px, ${y}px) rotate(${t * (8 + random('r' + i) * 14)}deg) rotateY(${t * 12}deg)`,
          opacity: interpolate(t, [0, 5, 70, 100], [0, 1, 1, 0], clamp), boxShadow: coin ? `0 0 14px ${GOLD}` : 'none'}} />;
      })}
    </AbsoluteFill>
  );
};

export const Roulette = () => {
  const f = useCurrentFrame(); const {width, height, durationInFrames} = useVideoConfig();
  const S = Math.min(width, height) * 0.68;          // wheel diameter
  const rot = rotation(f);
  const vel = Math.abs(rotation(f + 1) - rot);       // deg/frame
  const intro = interpolate(f, [0, 30], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  const hit = interpolate(f, [SPIN_END - 2, SPIN_END + 6, SPIN_END + 45], [0, 1, 0], clamp);
  const pulse = f > SPIN_END ? 1 + Math.sin((f - SPIN_END) / 5) * 0.012 * Math.exp(-(f - SPIN_END) / 60) : 1;
  const out = interpolate(f, [durationInFrames - 15, durationInFrames], [1, 0], clamp);
  const bulbs = 28;
  const chase = Math.floor(f / (vel > 6 ? 1 : 3));
  // pointer ticks on each segment pass
  const segAng = 360 / 12;
  const phase = ((rot % segAng) + segAng) % segAng;
  const tick = vel > 0.5 ? Math.max(0, 1 - phase / (segAng * 0.35)) * Math.min(1, vel / 8) : 0;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Bg hit={hit} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'relative', width: S, height: S, transform: `scale(${intro * pulse})`}}>
          {/* outer glow */}
          <div style={{position: 'absolute', inset: -S * 0.06, borderRadius: '50%', boxShadow: `0 0 ${80 + hit * 120}px ${30 + hit * 50}px ${PINK}66, 0 0 ${40 + hit * 80}px ${10 + hit * 30}px ${GOLD}55`}} />
          {/* motion-blur ghosts */}
          {[3, 2, 1].map((k) => (
            <Img key={k} src={staticFile('wheel2.png')} style={{position: 'absolute', inset: 0, width: S, height: S,
              transform: `rotate(${rot - vel * k * 0.35}deg)`, opacity: Math.min(0.35, vel / 40) * (1 - k * 0.2)}} />
          ))}
          <Img src={staticFile('wheel2.png')} style={{position: 'absolute', inset: 0, width: S, height: S, transform: `rotate(${rot}deg)`,
            filter: `blur(${Math.min(2.2, vel / 12)}px) saturate(1.15) contrast(1.08)`}} />
          {/* radial speed streaks */}
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', mixBlendMode: 'screen', opacity: Math.min(0.5, vel / 30),
            background: `repeating-conic-gradient(from ${rot * 1.7}deg, rgba(255,255,255,.0) 0deg, rgba(255,230,180,.35) 1deg, rgba(255,255,255,0) 6deg)`}} />
          {/* winning segment highlight */}
          {f > SPIN_END && <div style={{position: 'absolute', inset: 0, borderRadius: '50%', mixBlendMode: 'screen',
            opacity: interpolate(f - SPIN_END, [0, 8], [0, 1], clamp) * (0.55 + 0.45 * Math.sin((f - SPIN_END) / 4)),
            background: `conic-gradient(from -15deg, ${PINK}cc 0deg, ${GOLD}88 15deg, ${PINK}cc 30deg, transparent 30.5deg)`,
            WebkitMask: 'radial-gradient(circle, transparent 18%, black 19%)', mask: 'radial-gradient(circle, transparent 18%, black 19%)'}} />}
          {/* glossy highlight */}
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 25%, rgba(255,255,255,.22), transparent 45%)'}} />
          {/* gold rim with chasing bulbs */}
          <div style={{position: 'absolute', inset: -S * 0.045, borderRadius: '50%',
            background: `conic-gradient(from ${f * 2}deg, #8a5a14, ${GOLD}, #fff1c2, ${GOLD}, #7a4c0c, ${GOLD}, #fff1c2, ${GOLD}, #8a5a14)`,
            WebkitMask: `radial-gradient(circle, transparent ${S * 0.5 - 2}px, black ${S * 0.5}px)`, mask: `radial-gradient(circle, transparent ${S * 0.5 - 2}px, black ${S * 0.5}px)`,
            boxShadow: `inset 0 0 20px rgba(0,0,0,.6)`}} />
          {Array.from({length: bulbs}).map((_, i) => {
            const a = (i / bulbs) * Math.PI * 2;
            const R = S * 0.5 + S * 0.0225;
            const on = (i + chase) % 4 === 0 || hit > 0.2 || (f > SPIN_END + 45 && (i + Math.floor(f / 8)) % 2 === 0);
            const c = i % 2 ? GOLD : PINK;
            return <div key={i} style={{position: 'absolute', left: S / 2 + Math.cos(a) * R - S * 0.013, top: S / 2 + Math.sin(a) * R - S * 0.013,
              width: S * 0.026, height: S * 0.026, borderRadius: '50%', background: on ? '#fff' : '#5a3a10',
              boxShadow: on ? `0 0 ${S * 0.02}px ${S * 0.008}px ${c}, 0 0 ${S * 0.05}px ${c}` : 'inset 0 0 4px #000'}} />;
          })}
          {/* hub glow */}
          <div style={{position: 'absolute', left: S * 0.4, top: S * 0.4, width: S * 0.2, height: S * 0.2, borderRadius: '50%',
            boxShadow: `0 0 ${30 + hit * 60}px ${GOLD}`, opacity: 0.5 + hit * 0.5}} />
          {/* pointer */}
          <div style={{position: 'absolute', left: S / 2 - S * 0.045, top: -S * 0.085, width: S * 0.09, height: S * 0.13,
            transformOrigin: '50% 20%', transform: `rotate(${-tick * 14}deg)`,
            filter: `drop-shadow(0 0 ${10 + hit * 25}px ${GOLD}) drop-shadow(0 6px 8px rgba(0,0,0,.6))`}}>
            <svg viewBox="0 0 90 130" width="100%" height="100%">
              <defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stopColor="#9a6512" /><stop offset=".5" stopColor="#fff1c2" /><stop offset="1" stopColor="#b07a1c" /></linearGradient></defs>
              <path d="M45 128 L8 40 A40 40 0 1 1 82 40 Z" fill="url(#pg)" stroke="#6b430a" strokeWidth="3" />
              <circle cx="45" cy="38" r="14" fill={PINK} stroke="#fff1c2" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </AbsoluteFill>
      {/* flash */}
      <AbsoluteFill style={{background: `radial-gradient(circle, #fff6e0, ${PINK}88 60%, transparent)`, opacity: hit * 0.28, mixBlendMode: 'screen'}} />
      <Burst start={SPIN_END} size={S} />
    </AbsoluteFill>
  );
};
