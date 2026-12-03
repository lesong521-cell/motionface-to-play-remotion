export const colors = {
  ink: '#020617',
  navy: '#000933',
  navySoft: '#00144f',
  blue: '#0038b5',
  blueBright: '#0a56e7',
  blueLight: '#2f7bff',
  white: '#ffffff',
  paper: '#f4f3ee',
  red: '#f0321b',
  redDark: '#9f1608',
  gray: '#b9b9b4',
  grayDark: '#5d6168',
};

export const layout = {
  width: 1280,
  height: 720,
  fps: 30,
  durationInFrames: 634,
};

export const timing = {
  typographyStart: 0,
  typographyEnd: 132,
  servicesStart: 120,
  servicesEnd: 204,
  clayStart: 194,
  clayEnd: 330,
  logoFlashStart: 285,
  logoFlashEnd: 390,
  claySecondStart: 390,
  claySecondEnd: 522,
  wipeStart: 510,
  wipeEnd: 582,
  endCardStart: 582,
};

export const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};
