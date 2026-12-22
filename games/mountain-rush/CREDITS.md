# Credits

**Mountain Rush** is an adapted version of [Fayfa Rush](https://github.com/n201n/fayfa-rush), created by [@NawafAi_](https://x.com/NawafAi_) and released under the MIT License (see [LICENSE](LICENSE)). Adapted by Loudy Miguel with Claude.

## What was changed in this version

- New name on the menus, start arch and roadside flags, and its own names for saved data.
- It opens in English. Arabic is still one tap away at the top of the menu.
- The pictures, sounds and terrain are separate files instead of one 30 MB page, so the loading bar shows real progress and a dropped download is tried again.
- The driving, cars, road, weather and controls are the original's.

## Mountain relief

SRTM data courtesy of the U.S. Geological Survey. The section in `source/terrain/highlands.hgt` is drawn from tile N17E043, made available through [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/). See [USGS SRTM 1 Arc-Second Global](https://doi.org/10.5066/F7PR7TFT) and the [Tilezen attribution guide](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).

The game rotates and scales this elevation field, adds new spurs, basins and escarpments, then grades the fictional road and villages into the surface. The same modified relief appears in the preview.

## Vehicle recordings from Freesound

These recordings are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The attribution covers the game and the gameplay preview.

- Load and coast · [Sports Car Accelerating/Speeding Up Fast - Exhaust](https://freesound.org/people/EvanBoyerman/sounds/754775/) by EvanBoyerman
- Ignition and idle · [VEHCar\_loud car starting and driving away\_TK\_SASSMKH8020.wav](https://freesound.org/people/tim.kahn/sounds/640609/) by tim.kahn

The exhaust was edited into engine-speed bands, phase aligned, time resampled, filtered, levelled and looped. The ignition and idle recording was cut, equalized, resampled and looped. Both are mixed dynamically with the effects below. Credit identifies the original creators and does not imply endorsement.

## Other recordings from Freesound

The following recordings are offered under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The effects have been trimmed, filtered, resampled, looped or mixed for interactive playback.

- Intake and deceleration · [Car Engine Contact Recording-Mini Cooper S 2019\_Gunning\_it.wav](https://freesound.org/people/TheLittleCrow/sounds/669622/) by TheLittleCrow
- Wet road · [Car Interior, Driving on Highway, Wet Pavement, with Slow Acceleration at Beginning and Abrupt Stop at End](https://freesound.org/people/bmacphail/sounds/795866/) by bmacphail
- Tire spray · [Passing Car (Wet road)](https://freesound.org/people/Breviceps/sounds/462862/) by Breviceps
- Switches · [gearselect.wav](https://freesound.org/people/Mihacappy/sounds/827343/) by Mihacappy
- Clutch and shifts · [S07-08 Car gear shift lever.wav](https://freesound.org/people/craigsmith/sounds/675264/) by craigsmith
- Body contact · [Metal Hit 2](https://freesound.org/people/dslrguide/sounds/321482/) by dslrguide
- Impact · [S37-12 Car crash; no motor sound; metallic.wav](https://freesound.org/people/craigsmith/sounds/675460/) by craigsmith
- Puddle spray · [Water Puddle Splash](https://freesound.org/people/cookies+policy/sounds/563021/) by cookies+policy
- Tire chirp · [tire\_skid\_01](https://freesound.org/people/loganzsound/sounds/774264/) by loganzsound
- Sliding tires · [R03-19-Old Auto Tire Skid.wav](https://freesound.org/people/craigsmith/sounds/481668/) by craigsmith
- Mountain air · [Morning in swiss mountain](https://freesound.org/people/xkeril/sounds/757868/) by xkeril
- Birds · [04 - Birds\_stereo](https://freesound.org/people/Nordliecht/sounds/855955/) by Nordliecht
- Wipers · [Windshield wipers](https://freesound.org/people/gyzhor/sounds/874304/) by gyzhor
- Rain inside · [Rain on windshield](https://freesound.org/people/gyzhor/sounds/874298/) by gyzhor
- Rain outside · [Heavy Rain Downpour](https://freesound.org/people/Alex_hears_things/sounds/812615/) by Alex_hears_things

## Scanned materials and HDR skies

[Poly Haven CC0 assets](https://polyhaven.com/license) were resized, channel packed or logarithmically encoded for the real-time renderer. The panoramic skies are used for light and clouds. The mountains and route are built in the game.

- [Asphalt 02 — Rob Tuytel](https://polyhaven.com/a/asphalt_02)
- [Asphalt 04 — Jenelle van Heerden, Sergej Majboroda](https://polyhaven.com/a/asphalt_04)
- [Leaf Scattered Gravel — Dimitrios Savva](https://polyhaven.com/a/leaf_scattered_gravel)
- [Rock Face 04 — Dimitrios Savva](https://polyhaven.com/a/rock_face_04)
- [Leafy Grass — Charlotte Baglioni](https://polyhaven.com/a/leafy_grass)
- [Aerial Grass Rock — Rob Tuytel](https://polyhaven.com/a/aerial_grass_rock)
- [Old Stone Wall — Charlotte Baglioni](https://polyhaven.com/a/old_stone_wall)
- [Grey Plaster 02 — Rob Tuytel](https://polyhaven.com/a/grey_plaster_02)
- [Concrete Wall 004 — Dario Barresi, Charlotte Baglioni](https://polyhaven.com/a/concrete_wall_004)
- [Mossy Stone Wall — Amal Kumar](https://polyhaven.com/a/mossy_stone_wall)
- [Table Mountain 1 (Pure Sky) — Greg Zaal, Jarod Guest](https://polyhaven.com/a/table_mountain_1_puresky)
- [Kloppenheim 06 (Pure Sky) — Greg Zaal, Jarod Guest](https://polyhaven.com/a/kloppenheim_06_puresky)
- [Overcast Soil (Pure Sky) — Jarod Guest, Sergej Majboroda](https://polyhaven.com/a/overcast_soil_puresky)
- [Qwantani Dusk 2 (Pure Sky) — Greg Zaal, Jarod Guest](https://polyhaven.com/a/qwantani_dusk_2_puresky)

## Plants and rock models

[Poly Haven CC0 assets](https://polyhaven.com/license) were converted to packed meshes and textures. The three tree species and fern supply baked canopy renders. Near the road, the trees use reduced trunk meshes and three views of each of 81 leaf clusters per species. Instanced vegetation from these scans also supplied the colour and normal textures for the ground cover.

- [Island Tree 01 — Rob Tuytel, Rico Cilliers](https://polyhaven.com/a/island_tree_01)
- [Tree Small 02 — Rico Cilliers](https://polyhaven.com/a/tree_small_02)
- [Island Tree 02 — Rob Tuytel, Rico Cilliers](https://polyhaven.com/a/island_tree_02)
- [Fern 02 — Rob Tuytel, Rico Cilliers](https://polyhaven.com/a/fern_02)
- [Rock Moss Set 01 — Kless Gyzen](https://polyhaven.com/a/rock_moss_set_01)
- [Periwinkle Plant — Amal Kumar](https://polyhaven.com/a/periwinkle_plant)
- [Grass Medium 01 — Rob Tuytel, Rico Cilliers](https://polyhaven.com/a/grass_medium_01)
- [Grass Bermuda 01 — Rico Cilliers](https://polyhaven.com/a/grass_bermuda_01)
- [Nettle Plant — Rob Tuytel, Rico Cilliers](https://polyhaven.com/a/nettle_plant)
- [Shrub 02 — Rico Cilliers](https://polyhaven.com/a/shrub_02)

## Software and typography

The game uses [Three.js](https://threejs.org) (MIT) and the fonts Barlow Condensed, Cairo and Outfit (SIL Open Font License). Their notices are in the [licences](licences) folder.
