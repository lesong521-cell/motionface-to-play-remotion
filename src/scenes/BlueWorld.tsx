import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, colors} from '../theme';

export const BlueWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 85) * 18;
  const breathe = interpolate(frame, [0, 540], [1, 1.06], clamp);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${51 + drift / 40}% ${44 + drift / 100}%, #00328f 0%, #001b56 38%, ${colors.navy} 72%, #00051f 100%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 1420,
          height: 1420,
          left: '50%',
          top: '46%',
          transform: `translate(-50%, -50%) scale(${breathe}) rotate(${frame * 0.018}deg)`,
          borderRadius: '50%',
          border: '150px solid rgba(0, 48, 151, 0.16)',
          boxShadow:
            '0 0 0 2px rgba(67, 126, 255, 0.09), inset 0 0 140px rgba(0, 63, 201, 0.18), 0 0 210px rgba(0, 31, 112, 0.28)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1060,
          height: 1060,
          left: '51%',
          top: '47%',
          transform: `translate(-50%, -50%) scale(${1.02 + Math.sin(frame / 95) * 0.014})`,
          borderRadius: '50%',
          border: '2px solid rgba(107, 153, 255, 0.09)',
          boxShadow: 'inset 0 0 150px rgba(0, 49, 164, 0.24)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(115deg, rgba(255,255,255,0.018), transparent 28%, transparent 72%, rgba(0,0,0,0.16)), radial-gradient(ellipse at 50% 120%, rgba(20, 78, 219, 0.2), transparent 58%)',
        }}
      />
    </AbsoluteFill>
  );
};
