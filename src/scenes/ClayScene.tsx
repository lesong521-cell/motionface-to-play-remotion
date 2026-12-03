import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, colors} from '../theme';

const noise = `url("${staticFile('textures/grain.png')}")`;
const reveal = (frame: number, delay: number) =>
  interpolate(frame - delay, [0, 42], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const ClayBall: React.FC<{
  size: number; color: string; dark: string; left: number; top: number; delay: number; phase?: number;
}> = ({size, color, dark, left, top, delay, phase = 0}) => {
  const frame = useCurrentFrame();
  const p = reveal(frame, delay);
  const x = left + Math.sin((frame + phase) / 36) * 18;
  const y = top + (1 - p) * 420 + Math.sin((frame + phase) / 27) * 14;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', opacity: p,
        background: `radial-gradient(circle at 31% 24%, rgba(255,255,255,0.9) 0%, ${color} 17%, ${color} 45%, ${dark} 100%)`,
        boxShadow: `inset -${size * 0.09}px -${size * 0.1}px ${size * 0.15}px rgba(0,0,0,0.26), 0 ${size * 0.1}px ${size * 0.14}px rgba(0,4,25,0.26)`,
        overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', inset: 0, backgroundImage: noise, opacity: 0.25, mixBlendMode: 'soft-light'}} />
      <div style={{position: 'absolute', left: size * 0.19, top: size * 0.12, width: size * 0.27, height: size * 0.14, borderRadius: '50%', background: 'rgba(255,255,255,0.42)', filter: `blur(${size * 0.024}px)`, transform: 'rotate(-28deg)'}} />
    </div>
  );
};

const ClayBox: React.FC<{
  left: number; top: number; width: number; height: number; color: string; delay: number; rotate: number; radius?: number;
}> = ({left, top, width, height, color, delay, rotate, radius = 30}) => {
  const frame = useCurrentFrame();
  const p = reveal(frame, delay);
  return (
    <div
      style={{
        position: 'absolute', left, top: top + (1 - p) * 460, width, height, borderRadius: radius,
        background: `linear-gradient(145deg, ${color}, ${color} 48%, rgba(0,0,0,0.34))`,
        boxShadow: 'inset 9px 11px 20px rgba(255,255,255,0.2), 0 30px 38px rgba(0,3,20,0.28)',
        transform: `rotate(${rotate + frame * 0.14}deg) scale(${p})`, opacity: p, overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', inset: 0, backgroundImage: noise, opacity: 0.26, mixBlendMode: 'soft-light'}} />
    </div>
  );
};

const ClayRing: React.FC<{left: number; top: number; size: number; delay: number}> = ({left, top, size, delay}) => {
  const frame = useCurrentFrame();
  const p = reveal(frame, delay);
  return (
    <div
      style={{
        position: 'absolute', left, top: top + (1 - p) * 460, width: size, height: size, borderRadius: '50%',
        border: `${size * 0.17}px solid #05070d`, boxSizing: 'border-box',
        transform: `rotate(${-12 + frame * 0.2}deg) scale(${p})`, opacity: p,
        boxShadow: 'inset 10px 12px 22px rgba(255,255,255,0.08), 0 28px 36px rgba(0,3,20,0.3)',
      }}
    >
      <div style={{position: 'absolute', inset: -size * 0.17, borderRadius: '50%', backgroundImage: noise, opacity: 0.18, mixBlendMode: 'soft-light'}} />
    </div>
  );
};

export const ClayScene: React.FC<{variant?: 'first' | 'second'}> = ({variant = 'first'}) => {
  const frame = useCurrentFrame();
  const second = variant === 'second';
  const camera = interpolate(frame, [0, second ? 200 : 120], [1, second ? 1.055 : 1.075], clamp);
  const panX = interpolate(frame, [0, second ? 200 : 120], [8, -18], clamp);
  const panY = interpolate(frame, [0, second ? 200 : 120], [4, -12], clamp);

  return (
    <AbsoluteFill style={{transform: `translate(${panX}px, ${panY}px) scale(${camera})`}}>
      {second ? (
        <>
          <ClayBall size={430} color="#f7f6f1" dark="#999ca0" left={-150} top={90} delay={0} phase={20} />
          <ClayBox left={178} top={238} width={252} height={314} color={colors.paper} delay={8} rotate={8} radius={36} />
          <ClayBox left={430} top={134} width={292} height={202} color={colors.red} delay={15} rotate={-9} radius={32} />
          <ClayRing left={670} top={318} size={290} delay={23} />
          <ClayBox left={938} top={112} width={210} height={150} color="#b7b9b8" delay={30} rotate={12} radius={26} />
          <ClayBox left={1010} top={362} width={178} height={114} color={colors.red} delay={38} rotate={-6} radius={22} />
          <ClayBall size={126} color="#b7b9b8" dark="#4d535d" left={380} top={548} delay={44} phase={50} />
          <ClayBall size={92} color={colors.red} dark={colors.redDark} left={1162} top={66} delay={50} phase={60} />
        </>
      ) : (
        <>
          <ClayBall size={382} color="#f7f6f1" dark="#999ca0" left={-92} top={126} delay={2} phase={10} />
          <ClayBox left={424} top={158} width={306} height={224} color={colors.red} delay={8} rotate={-8} radius={34} />
          <ClayRing left={724} top={104} size={272} delay={16} />
          <ClayBox left={974} top={272} width={224} height={154} color={colors.paper} delay={22} rotate={11} radius={28} />
          <ClayBox left={1018} top={310} width={94} height={58} color={colors.red} delay={30} rotate={11} radius={14} />
          <ClayBall size={142} color="#b7b9b8" dark="#4d535d" left={292} top={526} delay={28} phase={30} />
          <ClayBall size={86} color={colors.red} dark={colors.redDark} left={1132} top={82} delay={36} phase={50} />
        </>
      )}
    </AbsoluteFill>
  );
};
