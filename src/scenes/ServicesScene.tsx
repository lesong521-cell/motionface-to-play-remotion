import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, colors} from '../theme';

const services = [
  {label: 'Brand Identity', x: 420, y: 64, w: 330, r: -8},
  {label: 'Brand Strategy', x: 820, y: 122, w: 350, r: 7},
  {label: 'Graphic Design', x: 700, y: 252, w: 330, r: -4},
  {label: 'Video Production', x: 990, y: 330, w: 360, r: 6},
  {label: 'Growth Marketing', x: 468, y: 448, w: 340, r: 5},
  {label: 'Video Editing', x: 180, y: 470, w: 300, r: -7},
];

export const ServicesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = interpolate(frame, [0, 22], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const exit = interpolate(frame, [106, 132], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        opacity: enter * (1 - exit),
        transform: `scale(${1 + exit * 0.12})`,
        fontFamily: '"DM Sans", sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 244,
          transform: `translateY(${(1 - enter) * 55}px) rotate(-5deg)`,
          color: colors.white,
          fontFamily: '"Archivo Black", sans-serif',
          fontSize: 122,
          lineHeight: 0.78,
          letterSpacing: '-0.08em',
          textShadow: '0 9px 0 rgba(0, 24, 93, 0.26)',
        }}
      >
        to<br />play<span style={{color: colors.red}}>.</span>
      </div>
      <div style={{position: 'absolute', left: 80, top: 454, width: 190, height: 2, background: 'rgba(255,255,255,0.5)'}} />
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 474,
          color: 'rgba(255,255,255,0.78)',
          fontSize: 14,
          lineHeight: 1.5,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
        }}
      >
        Ideas into motion<br />Brands into worlds
      </div>

      {services.map((service, i) => {
        const reveal = spring({
          frame: frame - (4 + i * 5),
          fps,
          config: {damping: 17, stiffness: 145, mass: 0.75},
        });
        const y = service.y + Math.sin((frame + i * 25) / 30) * 6;
        const x = service.x + Math.sin((frame + i * 47) / 52) * 14;
        const rotation = service.r + Math.sin((frame + i * 19) / 46) * 1.4;
        return (
          <div
            key={service.label}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: service.w,
              minHeight: 102,
              padding: '20px 25px',
              boxSizing: 'border-box',
              background: i === 4 ? colors.red : colors.paper,
              color: i === 4 ? colors.white : colors.ink,
              borderRadius: i % 2 ? '24px 24px 24px 6px' : '24px 6px 24px 24px',
              boxShadow: '0 16px 0 rgba(0, 17, 68, 0.17), 0 26px 34px rgba(0, 5, 28, 0.22)',
              transform: `translateY(${(1 - reveal) * 130}px) rotate(${rotation}deg) scale(${0.84 + reveal * 0.16})`,
              opacity: reveal,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <span style={{fontSize: 30, fontWeight: 700, letterSpacing: '-0.045em'}}>{service.label}</span>
            <span style={{fontSize: 36, lineHeight: 1}}>{i % 2 ? '↙' : '↗'}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
