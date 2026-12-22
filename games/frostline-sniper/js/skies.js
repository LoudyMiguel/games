// Five kinds of weather. az: where the sun stands (0 = straight ahead, + = right), el: how high.
export const SKIES = {
  dawn: { az: -1.72, el: 0.36, sun: [1.0, 0.74, 0.47], power: 6.0, haze: [0.46, 0.55, 0.72], glow: [1.15, 0.62, 0.30], fog: [0.000075, 0.00075, 46, 0], sky: 'morning', skySun: 0.655, skyK: 2.3, env: 0.56, tint: [1.0, 0.98, 1.0] },
  noon: { az: 1.15, el: 0.42, sun: [1.0, 0.90, 0.76], power: 3.7, haze: [0.42, 0.56, 0.78], glow: [0.6, 0.5, 0.38], fog: [0.00006, 0.0003, 40, 0], sky: 'monsoon', skySun: 0.64, skyK: 7.0, env: 0.7, tint: [0.9, 1.0, 1.12] },
  dusk: { az: 1.35, el: 0.33, sun: [1.0, 0.50, 0.27], power: 5.6, haze: [0.40, 0.35, 0.50], glow: [1.3, 0.46, 0.22], fog: [0.00007, 0.0005, 46, 0], sky: 'dusk', skySun: 0.60, skyK: 2.1, env: 0.8, tint: [1.0, 0.86, 1.0] },
  storm: { az: -0.6, el: 0.5, sun: [0.80, 0.88, 1.0], power: 1.5, sunK: 0.25, haze: [0.50, 0.55, 0.62], glow: [0.2, 0.2, 0.2], fog: [0.00055, 0.0007, 90, 1], sky: 'rain', skySun: 0.5, skyK: 1.35, env: 1.0, disc: 0, tint: [0.95, 1.0, 1.1] },
  night: { az: -0.75, el: 0.52, sun: [0.55, 0.72, 1.0], power: 1.25, sunK: 0.35, haze: [0.020, 0.042, 0.075], glow: [0.05, 0.08, 0.12], fog: [0.00007, 0.0004, 40, 0], sky: 'dusk', night: 1, env: 1.5, disc: 0.5 },
};
