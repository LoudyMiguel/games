# How the light was made

The game itself has no build step: edit the files in `js/` and reload.

The light on the walls and floor is worked out once and saved in `assets/light/`. Only redo it after changing the hall in `level.mjs`:

1. `node level.mjs` writes the hall as `level.bin` and `level.json`.
2. `gcc -O3 -march=native -ffast-math -fopenmp bake.c -o bake -lm`, then `./bake 280` (280 samples, about 7 minutes).
3. `python3 pack.py` packs the result into `assets/light/`.
