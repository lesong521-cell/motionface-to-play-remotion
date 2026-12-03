import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, colors} from '../theme';

export const BlackWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 27], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const x = interpolate(progress, [0, 1], [-1420, 0]);
  const logo = interpolate(frame, [10, 23], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: -220,
          left: x,
          width: 1380,
          height: 1180,
          background: '#010208',
          transform: 'skewX(-17deg)',
          boxShadow: '50px 0 80px rgba(0,0,0,0.4)',
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          opacity: logo,
          transform: `translateY(${(1 - logo) * 35}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            color: colors.white,
            transform: 'rotate(-4deg)',
          }}
        >
          <div style={{position: 'relative', width: 112, height: 112, border: `9px solid ${colors.white}`, borderRadius: '50%'}}>
            <div style={{position: 'absolute', inset: 25, borderRadius: '50%', background: colors.red}} />
            <div style={{position: 'absolute', left: 48, top: -10, width: 10, height: 132, background: colors.white, transform: 'rotate(38deg)'}} />
          </div>
          <div>
            <div
              style={{
                fontFamily: '"Archivo Black", sans-serif',
                fontSize: 120,
                letterSpacing: '-0.08em',
                lineHeight: 0.82,
              }}
            >
              sds<span style={{color: colors.red}}>.</span>
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: '0.3em',
              }}
            >
              SANDY DESIGN STUDIO
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
