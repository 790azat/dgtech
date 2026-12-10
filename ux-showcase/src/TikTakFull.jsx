import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing, random} from 'remotion';
import {rotation, SPIN_START, SPIN_END} from './Roulette';

const PINK = '#ff2e93', GOLD = '#f5c35b', VIOLET = '#7b3cff';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const IW = 1233, IH = 1154, CX = 621, CY = 396, R = 203;

export const TikTakFull = () => {
  const f = useCurrentFrame(); const {width, height, durationInFrames} = useVideoConfig();
  const k = height / IH;                       // fit height
  const W = IW * k, left = (width - W) / 2;
  const cx = CX * k, cy = CY * k, r = R * k;
  const rot = rotation(f);
  const vel = Math.abs(rotation(f + 1) - rot);
  const hit = interpolate(f, [SPIN_END - 2, SPIN_END + 6, SPIN_END + 45], [0, 1, 0], clamp);
  // camera: push in on wheel during spin, ease back after win
  const zoom = interpolate(f, [0, 40, SPIN_START + 30, SPIN_END, SPIN_END + 60, durationInFrames], [1.12, 1.02, 1.32, 1.4, 1.08, 1.04], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const shake = hit > 0.3 ? (random('sx' + f) - 0.5) * 10 * hit : 0;
  const intro = interpolate(f, [0, 20], [0, 1], clamp), out = interpolate(f, [durationInFrames - 15, durationInFrames], [1, 0], clamp);
  const press = interpolate(f, [SPIN_START - 6, SPIN_START, SPIN_START + 8], [1, 0.92, 1], clamp);
  const sweep = ((f * 14) % 2600) - 600;
  const badge = interpolate(f, [SPIN_END + 20, SPIN_END + 30], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.5))});
  return (
    <AbsoluteFill style={{background: '#07030d', opacity: intro * out, overflow: 'hidden'}}>
      {/* blurred extension of the design for wide frames */}
      <Img src={staticFile('tt2_base.jpg')} style={{position: 'absolute', inset: -60, width: width + 120, height: height + 120, objectFit: 'cover', filter: 'blur(40px) brightness(.45) saturate(1.3)'}} />
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px) scale(${zoom})`, transformOrigin: `${left + cx}px ${cy}px`}}>
        <div style={{position: 'absolute', left, top: 0, width: W, height, boxShadow: '0 0 120px rgba(0,0,0,.8)'}}>
          <Img src={staticFile('tt2_base.jpg')} style={{width: W, height}} />
          {/* wheel glow pulse */}
          <div style={{position: 'absolute', left: cx - r * 1.2, top: cy - r * 1.2, width: r * 2.4, height: r * 2.4, borderRadius: '50%', mixBlendMode: 'screen',
            background: `radial-gradient(circle, transparent 60%, ${GOLD}${Math.round((0.25 + 0.15 * Math.sin(f / 6) + hit * 0.5) * 255).toString(16).padStart(2, '0')} 75%, transparent 85%)`}} />
          {/* static dark ring to hide spoke stubs, then rotating disc */}
          <div style={{position: 'absolute', left: cx - r * 1.075, top: cy - r * 1.075, width: r * 2.15, height: r * 2.15, borderRadius: '50%', background: 'radial-gradient(circle, #2a150a 88%, #1a0c06 100%)'}} />
          {[3, 2, 1].map((g) => (
            <Img key={g} src={staticFile('wheel2.png')} style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r,
              transform: `rotate(${rot - vel * g * 0.35}deg)`, opacity: Math.min(0.35, vel / 40) * (1 - g * 0.2)}} />
          ))}
          <Img src={staticFile('wheel2.png')} style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, transform: `rotate(${rot}deg)`,
            filter: `blur(${Math.min(2, vel / 12)}px)`}} />
          <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', mixBlendMode: 'screen', opacity: Math.min(0.45, vel / 30),
            background: `repeating-conic-gradient(from ${rot * 1.7}deg, rgba(255,255,255,0) 0deg, rgba(255,220,170,.35) 1deg, rgba(255,255,255,0) 6deg)`}} />
          {f > SPIN_END && <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', mixBlendMode: 'screen',
            opacity: interpolate(f - SPIN_END, [0, 8], [0, 1], clamp) * (0.55 + 0.45 * Math.sin((f - SPIN_END) / 4)),
            background: `conic-gradient(from -15deg, ${PINK}cc 0deg, ${GOLD}88 15deg, ${PINK}cc 30deg, transparent 30.5deg)`,
            WebkitMask: 'radial-gradient(circle, transparent 18%, black 19%)', mask: 'radial-gradient(circle, transparent 18%, black 19%)'}} />}
          {/* pointer glow */}
          <div style={{position: 'absolute', left: cx - 30 * k, top: 140 * k, width: 60 * k, height: 60 * k, borderRadius: '50%', mixBlendMode: 'screen',
            background: `radial-gradient(circle, ${GOLD}${hit > 0.1 ? 'ff' : '88'}, transparent 70%)`, transform: `scale(${1 + hit + Math.sin(f / 5) * 0.1})`}} />
          {/* AUTO SPIN button pulse */}
          <div style={{position: 'absolute', left: 372 * k, top: 792 * k, width: 244 * k, height: 72 * k, borderRadius: 40 * k, mixBlendMode: 'screen',
            boxShadow: `0 0 ${(30 + Math.sin(f / 7) * 15) * k}px ${(10 + Math.sin(f / 7) * 6) * k}px ${PINK}`, opacity: f < SPIN_START + 10 ? 0.9 : 0.4,
            transform: `scale(${press})`}} />
          {/* TIK TAK counter badge 0 -> 1 */}
          <div style={{position: 'absolute', left: 120 * k, top: 38 * k, width: 34 * k, height: 34 * k, borderRadius: '50%', background: PINK, color: '#fff',
            fontFamily: 'Inter, Arial, sans-serif', fontWeight: 800, fontSize: 18 * k, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${badge})`, boxShadow: `0 0 ${20 * k}px ${PINK}`}}>1</div>
          {/* light sweep over the UI */}
          <div style={{position: 'absolute', top: -200, bottom: -200, left: sweep * k, width: 160 * k, transform: 'skewX(-20deg)', mixBlendMode: 'screen',
            background: 'linear-gradient(90deg, transparent, rgba(255,210,240,.18), transparent)'}} />
        </div>
      </AbsoluteFill>
      {/* sparkles */}
      {Array.from({length: 70}).map((_, i) => {
        const x = random('x' + i) * width, sp = 0.5 + random('s' + i) * 1.8, sz = 2 + random('z' + i) * 4;
        const y = ((random('y' + i) * (height + 100) - f * sp) % (height + 100) + height + 100) % (height + 100) - 50;
        const c = i % 3 ? GOLD : PINK;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: '50%', background: c,
          opacity: (0.3 + 0.7 * Math.abs(Math.sin(f / (8 + random('t' + i) * 18) + i))) * 0.8, boxShadow: `0 0 ${sz * 3}px ${c}`}} />;
      })}
      {/* win flash + burst from wheel center */}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% ${cy / height * 100}%, #fff6e0, ${PINK}88 50%, transparent 75%)`, opacity: hit * 0.3, mixBlendMode: 'screen'}} />
      {f >= SPIN_END && Array.from({length: 80}).map((_, i) => {
        const t = f - SPIN_END;
        const a = random('a' + i) * Math.PI * 2, v = 12 + random('v' + i) * 24;
        const d = v * t, gx = Math.cos(a) * (r * zoom + d), gy = Math.sin(a) * (r * zoom + d) + 0.18 * t * t;
        const coin = i % 4 === 0, w = coin ? 34 : 10 + random('w' + i) * 10, h = coin ? 34 : 18 + random('h' + i) * 8;
        return <div key={i} style={{position: 'absolute', left: width / 2 + gx, top: cy + gy, width: w, height: h, borderRadius: coin ? '50%' : 3,
          background: coin ? `radial-gradient(circle at 35% 35%, #fff6c8, ${GOLD} 45%, #8a5a00)` : [GOLD, PINK, '#fff', VIOLET][i % 4],
          transform: `rotate(${t * (8 + random('r' + i) * 14)}deg) rotateY(${t * 12}deg)`, opacity: interpolate(t, [0, 5, 70, 100], [0, 1, 1, 0], clamp)}} />;
      })}
      {f >= SPIN_END && [0, 1, 2].map((g) => {
        const lt = f - SPIN_END - g * 7; if (lt < 0) return null;
        const rr = r * zoom + lt * 20;
        return <div key={'ring' + g} style={{position: 'absolute', left: width / 2 - rr, top: cy - rr, width: 2 * rr, height: 2 * rr, borderRadius: '50%',
          border: `${6 - g * 1.5}px solid ${g === 1 ? PINK : GOLD}`, opacity: interpolate(lt, [0, 40], [0.9, 0], clamp), boxShadow: `0 0 30px ${g === 1 ? PINK : GOLD}`}} />;
      })}
    </AbsoluteFill>
  );
};
