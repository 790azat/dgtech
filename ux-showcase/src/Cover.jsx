import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
const GOLD = '#f2c14e', PINK = '#ff2e93';
const font = {fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'};
const Ph = ({src, w, style}) => (
  <div style={{position: 'absolute', padding: w * 0.03, borderRadius: w * 0.12, background: 'linear-gradient(145deg,#2a2a35,#0c0c12)',
    boxShadow: `0 40px 90px rgba(0,0,0,.8), 0 0 70px ${GOLD}35, inset 0 0 0 2px #3a3a48`, ...style}}>
    <Img src={staticFile(src)} style={{width: w, height: w * 1.777, objectFit: 'cover', borderRadius: w * 0.09, display: 'block'}} />
  </div>
);
export const Cover = () => (
  <AbsoluteFill style={{background: '#07070d', overflow: 'hidden', ...font}}>
    <AbsoluteFill style={{background: `radial-gradient(circle at 25% 30%, ${GOLD}40, transparent 45%), radial-gradient(circle at 80% 75%, ${PINK}30, transparent 45%), radial-gradient(circle at 70% 20%, #7dff6a22, transparent 40%)`}} />
    <AbsoluteFill style={{background: `repeating-conic-gradient(from 0deg at 50% -10%, ${GOLD}00 0deg, ${GOLD}40 4deg, ${GOLD}00 9deg, ${GOLD}00 18deg)`, opacity: .25, maskImage: 'linear-gradient(180deg, black, transparent 70%)', WebkitMaskImage: 'linear-gradient(180deg, black, transparent 70%)'}} />
    <div style={{position: 'absolute', inset: 0, transform: 'rotate(-10deg) translate(380px, 40px)'}}>
      <Ph src="jp3.png" w={300} style={{left: 640, top: 40}} />
      <Ph src="flow18.png" w={300} style={{left: 990, top: -60}} />
      <Ph src="jp6.png" w={300} style={{left: 990, top: 560}} />
      <Ph src="tt_m0.png" w={300} style={{left: 640, top: 650}} />
      <Ph src="flow10.png" w={300} style={{left: 1340, top: 180}} />
      <Ph src="jp1.png" w={300} style={{left: 290, top: 760}} />
    </div>
    <div style={{position: 'absolute', left: 90, top: 140, width: 760}}>
      <Img src={staticFile('logo.png')} style={{width: 220}} />
      <div style={{color: GOLD, fontSize: 30, fontWeight: 800, letterSpacing: 10, marginTop: 70}}>UI / UX DESIGN</div>
      <div style={{color: '#fff', fontSize: 120, fontWeight: 900, lineHeight: 1, marginTop: 20, textShadow: '0 10px 40px rgba(0,0,0,.8)'}}>Casino<br />Games</div>
      <div style={{height: 10, width: 150, background: GOLD, borderRadius: 5, marginTop: 36}} />
      <div style={{color: '#c9c9db', fontSize: 34, marginTop: 36, lineHeight: 1.5, textShadow: '0 4px 20px #000'}}>Jackpot · Tik-Tak Wheel · Golden Tree<br />Greyhound Racing · Pascal Rewards<br />Deal or No Deal</div>
    </div>
  </AbsoluteFill>
);
