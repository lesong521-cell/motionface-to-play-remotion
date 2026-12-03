import React from 'react';
import {Composition} from 'remotion';
import {ToPlayRecreation} from './ToPlayRecreation';
import {layout} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ToPlayRecreation"
      component={ToPlayRecreation}
      durationInFrames={layout.durationInFrames}
      fps={layout.fps}
      width={layout.width}
      height={layout.height}
    />
  );
};
