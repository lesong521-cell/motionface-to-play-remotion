import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, colors} from '../theme';

type Phrase = {from: number; to: number; words: string[]; starts: number[]};

const phrases: Phrase[] = [
  {from: 4, to: 78, words: ['creativity', 'is', 'like', 'a', 'game,'], starts: [4, 12, 21, 31, 41]},
  {from: 84, to: 108, words: ['and', 'yes,', 'we', 'like'], starts: [84, 91, 99, 107]},
  {from: 108, to: 120, words: ['and', 'yes,', 'we', 'like', 'to', 'play.'], starts: [108, 110, 112, 114, 116, 118]},
  {from: 119, to: 132, words: ['to', 'play'], starts: [119, 123]},
];

const AnimatedWord: React.FC<{text: string; start: number; frame: number; fps: number}> = ({text, start, frame, fps}) => {
  const progress = spring({frame: frame - start, fps, config: {damping: 19, stiffness: 165, mass: 0.7}});
  const opacity = interpolate(frame - start, [0, 5], [0, 1], clamp);
  const y = interpolate(progress, [0, 1], [34, 0]);
  const rotate = interpolate(progress, [0, 1], [3.5, 0]);
  return (
    <span
      style={{
        display: 'inline-block',
        marginRight: '0.16em',
        opacity,
        transform: `translate3d(0, ${y}px, 0) rotate(${rotate}deg) scale(${0.94 + progress * 0.06})`,
        transformOrigin: '50% 100%',
        textShadow: '0 5px 0 rgba(0, 18, 73, 0.2), 0 13px 26px rgba(0, 5, 30, 0.14)',
      }}
    >
      {text}
    </span>
  );
};

export const TypographyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const exit = interpolate(frame, [122, 132], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const camera = interpolate(frame, [0, 132], [0.98, 1.025], clamp);

  return (
    <AbsoluteFill
      style={{
        fontFamily: '"Archivo Black", sans-serif',
        fontSize: 66,
        lineHeight: 1,
        letterSpacing: '-0.07em',
        textTransform: 'lowercase',
        color: colors.white,
      }}
    >
      <div style={{position: 'absolute', inset: 0, opacity: 1 - exit, transform: `scale(${camera + exit * 0.04})`}}>
        {phrases.map((phrase, phraseIndex) => {
          const fadeIn = interpolate(frame, [phrase.from - 3, phrase.from + 2], [0, 1], clamp);
          const fadeOut = interpolate(frame, [phrase.to, phrase.to + 5], [1, 0], clamp);
          return (
            <div
              key={phraseIndex}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50.5%',
                width: '100%',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                opacity: fadeIn * fadeOut,
                transform: 'translate(-50%, -50%) scaleX(0.94)',
              }}
            >
              {phrase.words.map((word, i) => (
                <AnimatedWord key={`${word}-${i}`} text={word} start={phrase.starts[i]} frame={frame} fps={fps} />
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
