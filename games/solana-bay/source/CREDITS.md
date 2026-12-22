# Credits

**Solana Bay: Lantern Night** was made by oxomkbk (玛卡巴卡) and released under the MIT License (see LICENSE).
Original project: https://github.com/oxomkbk/GTA-Web-Version

| What | Who | Licence |
|---|---|---|
| Game code, city, story, art and sound | oxomkbk (玛卡巴卡) | MIT |
| Hero car, "Car Concept" | Eric Chadwick, (c) 2024 Darmstadt Graphics Group GmbH, from the [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| People and motion capture | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), (c) Microsoft Corporation | MIT |
| Scanned surfaces and street props | [Poly Haven](https://polyhaven.com) | CC0 |
| 3D engine | [three.js](https://threejs.org) | MIT |

## What was changed in this version

- The car model was changed: simplified, its textures recompressed, and the sponsor logos, emblem and number plate removed.
- Enemies are now cyber robots drawn in code. The soldier model was removed, because its licence does not allow sharing the file.
- New Robot Arena mode, with four waves of robots.
- On-screen buttons for phones, menus that fit a small screen, and a much lighter Low setting.
- The optional Neon Sky Dome district was removed to keep the download small.
- Models, textures and motion capture were made smaller (about 167 MB down to 40 MB).
- Fixed a crash when choosing High or Ultra graphics on an ordinary monitor.

---

The original project's notes follow. Parts of them describe things removed above.

# Solana Bay: credits and production notes

Everything in the city is generated in code at load time. No external models, textures or fonts are downloaded; all signage and advertising brands are original.

## Run
- `npm install` then `npm run dev`
- URL flags: `?quality=ultra|high|balanced|low`, `?atmo=dusk`, `?mode=director|drive|drone|walk`, `?debug=1` (still-frame QA helpers)

## Play — *Solana Bay: Lantern Night*
A third-person evening in a living coastal city, from golden hour to the midnight festival.
- **Ch.1 Golden Hour** — meet Mara on the Coraline terrace (Marina Drive).
- **Ch.2 Lanterns for the Bay** — photograph 2 of the 8 viewpoints (blue beacons) and collect 6 of the 24 memory lanterns (amber).
- **Ch.3 Above the City** — ride the elevator to the Skyline Deck at blue hour.
- **Ch.4 Lantern Night** — join Mara at the festival on Solana Beach: time-lapse to midnight, lantern release, fireworks finale. Free roam afterwards with fireworks on the hour.
- Keys: WASD move · Shift run · Space jump · E interact/advance dialogue · F drive / step out · P photo mode (Space shoots) · G fireworks (after the finale) · T weather · H hide HUD · Esc pause menu.
- Progress, settings and your photo album are saved in the browser.

## Phase 5 — visual foundation rebuild

**First person is the default.** `game/hero.js` (`HeroCam.updateFirstPerson`) puts the camera at 1.64 m eye height (1.14 m crouched). It uses separate horizontal and vertical sensitivity, optional mouse smoothing, a horizontal-FOV setting (default 85°), spring-filtered kerbs and landings, and a footstep-synced head bob with no camera roll. `game/firstperson.js` draws gloved hands and the held weapon in a separate viewmodel pass: depth is cleared, so guns never clip walls. It handles sway, recoil, reload and aim-down-sights. Getting into or out of a car blends the camera (0.85 s in, 0.7 s out). Third person is still available as an option.

**Image clarity.** The audit found the old High preset rendered at 1.19× pixel ratio on a 2× display, further scaled to 88% by adaptive resolution. That's about 35% of native pixels, stretched by CSS. Chromatic aberration, grain, anamorphic streaks and 4× MSAA on every post target added more softness and cost. Now:
- Ultra renders at native 2×, High at 1.5×, Medium at 1.25×.
- Anti-aliasing is SMAA on high-density screens.
- Film effects are opt-in.
- Adaptive resolution is off by default and floors at 85%.
- Textures use 16× anisotropic filtering.

**Scanned assets** (all downloaded with the user's permission):
| Asset | Source | Licence |
|---|---|---|
| PBR surfaces in use: road_damaged (Dimitrios Savva), concrete_pavement_02, concrete_tile_facade (Charlotte Baglioni), herringbone_pavement_02, concrete_panels (Amal Kumar), coast_sand_01, white_plaster_rough_02, red_brick_03, rock_face_01 (island), wood_planks_grey (pier) | polyhaven.com | CC0 |
| PBR surfaces superseded (still in public/assets/tex, unused): asphalt_02, granite_tile, patterned_paving_02, concrete_wall_008, rectangular_facade_tiles_02 | polyhaven.com | CC0 |
| Props: street_lamp_02, modular_street_seating, painted_wooden_bench, metal_trash_can, fire_hydrant, planter_box_01, potted_plant_02, outdoor_table_chair_set_01, CoffeeCart_01, utility_box_02, shrub_02, fern_02, grass_medium_01, namaqualand_boulder_02, wooden_picnic_table, lifebuoy, concrete_road_barrier, security_camera_01, exterior_aircon_unit, rollershutter_door, modular_fire_escape, service_pistol | polyhaven.com | CC0 |
| HDRI kloofendal_48d_partly_cloudy_puresky (downloaded, not shipped) | polyhaven.com | CC0 |
| CarConcept.glb — the Solana GT (body, interior, wheels, lights) | [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept); model and textures by Eric Chadwick, © 2024 Darmstadt Graphics Group GmbH | CC BY 4.0 |

- `render/assets.js` packs the surfaces into texture arrays (albedo, normal, AO/roughness/metal), used by the ground and facade shaders.
- `world/scatter.js` instances the props in 120 m cells with a per-model view distance.
- `world/crowd.js` holds the rigged-figure code.
- Textures were recompressed to WebP (1024 px). The shipped assets total 55 MB.

### Real people — Microsoft Rocketbox (MIT)
12 avatars (Business_Female_01, Business_Male_02, Female_Adult_03, Female_Adult_08, Female_Adult_12, Male_Adult_05, Male_Adult_09, Sports_Female_01, Chef_Female_01, Police_Male_01, Security_Male_01, Delivery_Male_01) and 12 motion-capture clips (walk neutral/cool, run, idle breathe/look-around, talking; female and male sets) from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), © Microsoft Corporation, MIT License. Textures converted from 2K TGA to 1K WebP. Used for the nearest pedestrians, shopkeepers, story characters, the street musician and the player's own body (`world/humans.js`).

### Sky v2
Physical atmosphere (Rayleigh + Mie + ozone single scattering, sun and moon) in a sky-view LUT; world sunlight, ambient, fog and water colour from the same model; galactic-coordinate Milky Way; temperature-coloured star field; ray-marched aurora curtains; dispersion rainbow (`world/sky.js`, `game/environment.js`). Before/after: `qa/sky_before.jpg`, `qa/sky_after.jpg`.

## Open-world gameplay (Phase 4)
- **Language** — full Simplified Chinese / English. `src/i18n/i18n.js` (LocalizationManager: `t()`, live `setLang`, number/money/clock formatting, key names) with `src/i18n/locales/en-US.js` and `zh-CN.js`. Switch 中文 | English on the title screen, pause menu, Control Center (header + Game tab) and the map hub; the choice is saved and the browser language is the first default. Every HUD string, prompt, dialogue line, mission, shop, weapon, vehicle, place and street name is localized and updates without reload.
- **On foot** — jog / sprint with stamina (Shift) / walk (Z) / crouch (C) / jump; first- and third-person; aim (RMB) with over-the-shoulder camera; head look, blinking, finger curl, aim and crouch poses.
- **Interaction** (`game/world.js`) — one system for every prompt: talk to anyone (E), enter shops, start jobs, ride elevators, photograph viewpoints, take any parked or slow traffic car (F).
- **Vehicles** (`game/player.js`) — nine drivable models with their own handling (Solana GT, Vespera RS supercar, Corsa Coupé, Meridian Sedan, Bay Cab, Cascade SUV, Porter Van, Ridgeback Pickup, Metro Liner bus); gears, damage and smoke, headlights (L), horn (H), handbrake (Space), camera views (C), nitro on sports cars.
- **Weapons** (`game/weapons.js`) — Kestrel P9, Wasp SMG, Breaker 12, Lancer AR: aim, fire, reload (R), ammo, recoil, spread, muzzle flash, tracers, sparks, hit markers; weapon wheel (hold Q) and 1–5. Civilians duck and run; mission enemies take cover-less evasive fights and go down without gore. Health regenerates; when knocked out you wake at Bayview Clinic.
- **Jobs** (`game/missions.js`) — Hot Delivery (timed courier), Harbour Sprint (12-checkpoint time trial with medals), Night Shift at the Pier (combat), City Through a Lens (photography), Sideways at the Docks (drift challenge), plus the Lantern Night story.
- **Places & economy** (`game/career.js`) — Café Lumen (food heals), Bayside Outfitters (weapons/ammo), Coastline Motors (buy cars), Harbor Garage (collect/repair), Threadline (outfits), Bayview Clinic, Marina Loft safe house (save/rest). Money, owned vehicles, outfits, ten achievements, discoveries.
- **Living city** — police pursuits, street musicians that draw crowds, pop-up fireworks and passing showers happen on their own; peds flee danger and stop to talk.
- **Hub** (M / J / I) — zoomable world map with waypoints, mission list with routes, inventory and garage, records and achievements.
- **Save** — story, money, weapons and ammo, vehicles, outfit, completed jobs, position.

## Control Center (Tab / Start)
A full in-game console; every control is live and saved:
- **Character** — always-run, third/first person, camera distance, shoulder, FOV, sensitivity, smoothing, invert Y.
- **Camera** — third person, first person, free camera (speed/sensitivity/smoothing), Cinematic Cruise (start, hover, take control, chapter jump, tour speed), auto cinematographer.
- **Sky & World** — sky presets (Living sky, Golden Hour, Dramatic Sunset, Pink Twilight, Rainbow after Rain, Starry Night, Aurora Night, Moonlit Sea Fog, Thunderstorm), time of day, time flow, weather, fireworks show / salvo / sky lanterns.
- **Experiences** — Aurora Night (dunes), Rainbow after Rain and Spectacular Sunset (Skyline Deck), Starry Night (pier), Pink Twilight (canal), Lantern Festival Fireworks (beach).
- **Graphics** — Ultra/High/Medium/Low, render scale, adaptive resolution, exposure, shadows, reflections, GTAO, texture filtering, AA (FXAA / MSAA / both), bloom + strength, depth of field, film grain, effects quality, volumetric clouds, traffic and crowd density.
- **Audio** — master, music, environment, sound effects, mute. **Game** — pause world, save, restart, reset position, quit, fullscreen, HUD/minimap/hint toggles, diagnostics, restore defaults. **Controls** — rebind every action; gamepad layout (standard mapping).
- **F3** — developer diagnostics: FPS, frame avg/p95/p99/max, CPU update/submit, draws, triangles, programs/geometries/textures, resolution & scale, population, bottleneck hint.

## Sky phenomena (`world/sky.js`, `game/environment.js`)
Aurora (layered curtain march, green hem → violet/pink tops, rays, airglow, lights the world), rainbow (primary 42° + reversed secondary, Alexander's band, appears by itself when rain stops in low sun), Belt of Venus twilight, Milky Way with core and dust lanes, meteor showers from a radiant. Presets blend smoothly; phenomena fade in over seconds.

## Cinematic Cruise
Title menu → **Cinematic Cruise** (or pause menu in-game). A continuous ~7-minute directed journey, golden hour to midnight, in seven chapters:
Solana Bay (sea approach) → Rain on Marina Drive (sun shower) → The Solana Tower (crane reveal, then a rainbow over the bay) → Canal Quarter (pink twilight on the water) → Aurora over the City → Lantern Night (stars, meteors, fireworks) → Every Year (pull-back panorama). It loops from the title.
- **E** / Enter — step out on foot exactly where the camera is (smooth camera blend down to the hero; time and weather are kept).
- **O** / Space — scenic observation: the camera eases to a hover, drag to look around; press again to resume.
- **Esc** — title (from the title menu) or pause menu (in-game). **H** hides the hint bar.

## Systems (src/)
- `game/character.js` + `game/hero.js` — jointed procedural character (walk/run/jump/land/idle/wave), third-person controller with platforms and collisions, spring-arm camera.
- `game/environment.js` — time of day (sunset → blue hour → night, moon rise, lights switching on) and weather (clear, cloudy, rain, storm, sea fog) with gradual wetting and drying.
- `world/landscape.js` — mountain range with aerial perspective and village lights, lighthouse island, festival plaza, floating lanterns, Skyline Deck.
- `game/player.js` — hero coupe: arcade physics with wet-grip, drift, nitro, collisions with buildings/traffic, pedestrians that leap aside; chase camera with shake and speed FOV.
- `game/game.js` — story chapters, checkpoints, light-pillar markers, stardust, scoring, dialogue, finale cinematography.
- `game/audio.js` — fully procedural WebAudio: rain, thunder, engine, tyres, impacts, firework whistles/booms (speed-of-sound delay), finale pad.
- `render/fireworks.js` — GPU fireworks (peony, chrysanthemum, willow, kamuro, ring, heart, palm, crossette, strobe), launch trails, burst light on city/clouds/water, sky lanterns.
- `world/layout.js` — city plan: grid, districts, lamp IDs, signal timing, colliders.
- `world/buildings.js` — towers with setbacks and crowns, the twisting 330 m Solana Tower, Bayside condos with balconies, art-deco hotels (fins, eyebrows, neon), brick walk-ups with fire escapes and water tanks, shopfronts with signs and awnings, garages, billboards, LED wall.
- `render/materials.js` — facade shader (parallax-recessed windows with jambs/sills, per-building joinery, ray-cast interiors with furniture, blinds, curtains and moving occupants; brick/concrete/stucco/panel/glass surfaces with weathering), ground shader (asphalt detail, patches, cracks, markings, manholes, drains, gutter run-off, puddles, rain ripples, analytic street-lamp pools, blurred/streaked planar reflections), sea.
- `render/lighting.js` — per-frame selection of the nearest lamps and vehicle lights injected into every PBR material; altitude-dependent height fog.
- `world/carModel.js` + `world/vehicles.js` — lofted car bodies (7 types incl. a transit bus), transparent glass with interiors, rotating/steering wheels; IDM traffic with signals, turns, blinkers, brake lights, headlight beams, tyre spray, a lane closed for road works, parked cars, GPU far-traffic streams.
- `world/people.js` — articulated pedestrians (3 clothing silhouettes), umbrellas, sidewalk navigation, signal-aware crossing, idling.
- `world/props.js` / `world/streets.js` — lamps, signals, pedestrian signals, signs, traffic cameras, utility poles and wires, café terraces, scaffolding, road works, dumpsters, planters, furniture, pier and Ferris wheel.
- `world/sky.js` (Storm · Clear Night · Sunset · Blue Hour: moon, Milky Way, twinkling stars, shooting stars, rim-lit clouds), `render/post.js` lens raindrops, `world/weather.js`, `world/ambient.js` — storm sky with lightning, rain/splashes/steam, helicopter searchlight, aircraft, boats, bridge, distant skyline.
- `camera/cruise.js` — the Grand Tour: centripetal Catmull-Rom path + matched look-target spline, eased arc-length speed profile, critically damped heading, sub-degree breathing drift, pre-computed collision clearance (dilated and blurred so lifts never pop), cues for time of day, weather and the fireworks show, chapter titles, observation mode and ground hand-off.
- **Canal Quarter** (`world/streets.js`, `world/buildings.js`, `world/vegetation.js`) — four blocks of Mercer St become a stone-walled canal: wet embankments, arched culverts under the avenues, humped footbridges you can walk over, wrought-iron railings, swan-neck lamps, paper-lantern strings over the water, narrow brick/stucco canal houses, and quays lined with broadleaf trees and jacarandas. Broadleaf street trees also line Old Town.
- `camera/director.js` — virtual cinematographer (14 shot types, collision- and line-of-sight-validated); `camera/controllers.js` — follow-car, drone and walk.
- `render/clouds.js` — raymarched volumetric clouds (tileable 3D Perlin-Worley volume, shadow march toward moon/sun, dual-lobe Henyey-Greenstein silver linings, powder term, city glow from below, lightning and fireworks lighting them from inside), rendered at reduced resolution and composited by the sky.
- `render/volumetrics.js` — light shafts in rain and mist under street lamps and in front of headlights.
- `render/lightning.js` — branching cloud-to-ground bolts with thunder delayed by distance.
- Sun/moon key light casts camera-following, texel-snapped soft shadows (4096 Ultra · 2048 High · 1024 Balanced · off Low).
- `render/post.js` — GTAO ambient occlusion → HDR sanitize → bloom → anamorphic streaks + grade → ACES → dither → FXAA, shot dissolves. The lens stays dry.
