import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, colors} from '../theme';

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 16, stiffness: 120, mass: 0.85}});
  const text = interpolate(frame, [3, 18], [0, 1], clamp);
  const line = interpolate(frame, [8, 28], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const float = Math.sin(Math.min(frame, 24) / 20) * 3;

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: colors.white, fontFamily: '"DM Sans", sans-serif', backgroundColor: colors.navy}}>
      <div
        style={{
          position: 'absolute',
          width: 690,
          height: 690,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.14)',
          transform: `scale(${0.78 + p * 0.22})`,
          opacity: p * 0.75,
        }}
      />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          transform: `translateY(${(1 - p) * 55 + float}px) scale(${0.9 + p * 0.1})`,
          opacity: p,
        }}
      >
        <div style={{position: 'relative', width: 138, height: 138, border: `10px solid ${colors.white}`, borderRadius: '50%'}}>
          <div style={{position: 'absolute', inset: 30, borderRadius: '50%', background: colors.red}} />
          <div style={{position: 'absolute', left: 59, top: -13, width: 11, height: 164, background: colors.white, transform: 'rotate(38deg)'}} />
        </div>
        <div
          style={{
            fontFamily: '"Archivo Black", sans-serif',
            fontSize: 178,
            lineHeight: 0.78,
            letterSpacing: '-0.095em',
            textShadow: '0 12px 0 rgba(0, 18, 74, 0.3)',
          }}
        >
          sds<span style={{color: colors.red}}>.</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '61%',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.31em',
          opacity: text,
        }}
      >
        SANDYDESIGNSTUDIO
      </div>
      <div style={{position: 'absolute', top: '68%', width: 310 * line, height: 2, background: colors.white}} />
      <div
        style={{
          position: 'absolute',
          top: '72%',
          fontSize: 14,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.72)',
          opacity: line,
        }}
      >
        Creativity is like a game
      </div>
    </AbsoluteFill>
  );
};
