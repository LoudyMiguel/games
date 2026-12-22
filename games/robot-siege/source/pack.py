# Packs the simulated light: cube-root coded bytes (0..16), with a little noise to hide steps in the dark.
import numpy as np
from PIL import Image
rng = np.random.default_rng(1)
a = np.fromfile('light.f32', '<f4').reshape(1024, 1024, 3)
enc = lambda v: np.cbrt(np.clip(v, 0, 16) / 16) * 255
b = np.clip(enc(a) + rng.random(a.shape[:2])[..., None] - 0.5, 0, 255).round().astype('u1')
Image.fromarray(b).save('../assets/light/light.png', optimize=False, compress_level=9)
np.clip(enc(np.fromfile('probes.f32', '<f4')), 0, 255).round().astype('u1').tofile('../assets/light/probes.bin')
