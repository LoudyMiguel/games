# Tempest Rescue: source

The game in the folder above is built from these files.

```
npm install
npm run build
```

Then copy everything inside `dist/` to the game folder.

- `src/game/`: missions, sharks, the sea machine, cannon, lights, screens, sounds (made for this game)
- `src/simulation/`, `src/ocean/`, `src/atmosphere/`, `src/boat/`, `src/depth/`, `src/render/`: the sea, the storm and the boat of Storm Passage by Heldeneye (MIT), with changes for the missions
