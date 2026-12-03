import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {BlueWorld} from './scenes/BlueWorld';
import {TypographyScene} from './scenes/TypographyScene';
import {ServicesScene} from './scenes/ServicesScene';
import {ClayScene} from './scenes/ClayScene';
import {BlackWipe} from './scenes/BlackWipe';
import {EndCard} from './scenes/EndCard';
import {layout, timing} from './theme';

export const ToPlayRecreation: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#000933', overflow: 'hidden'}}>
      <Audio src={staticFile('audio/score.wav')} />
      <BlueWorld />
      <Sequence from={timing.typographyStart} durationInFrames={timing.typographyEnd - timing.typographyStart}>
        <TypographyScene />
      </Sequence>
      <Sequence from={timing.servicesStart} durationInFrames={timing.servicesEnd - timing.servicesStart + 10}>
        <ServicesScene />
      </Sequence>
      <Sequence from={timing.clayStart} durationInFrames={timing.clayEnd - timing.clayStart + 10}>
        <ClayScene />
      </Sequence>
      <Sequence from={timing.logoFlashStart} durationInFrames={timing.logoFlashEnd - timing.logoFlashStart + 4}>
        <EndCard />
      </Sequence>
      <Sequence from={timing.claySecondStart} durationInFrames={timing.claySecondEnd - timing.claySecondStart + 8}>
        <ClayScene variant="second" />
      </Sequence>
      <Sequence from={timing.wipeStart} durationInFrames={timing.wipeEnd - timing.wipeStart}>
        <BlackWipe />
      </Sequence>
      <Sequence from={timing.endCardStart} durationInFrames={layout.durationInFrames - timing.endCardStart}>
        <EndCard />
      </Sequence>
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: 0.05,
          mixBlendMode: 'soft-light',
          backgroundImage: `url(${staticFile('textures/grain.png')})`,
          backgroundRepeat: 'repeat',
        }}
      />
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: 'inset 0 0 170px rgba(0, 3, 20, 0.25)'}} />
    </AbsoluteFill>
  );
};
