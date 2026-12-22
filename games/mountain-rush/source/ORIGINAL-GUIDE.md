# Fayfa Rush gameplay and development guide

Fayfa Rush is a single-player arcade racer set in the mountains of Jazan, Saudi Arabia. The 6.78 km stage is an imagined drive through Fayfa, with a 32 m starting grid, four intermediate timing gates and five sectors. The route and its villages are fictional. The surrounding ridgelines come from an elevation sample of the Fayfa area. The landscape has been rotated, compressed and reshaped around the course.

## Play

The game opens in Arabic. Choose **English** at the top of the main menu or change **اللغة** in **إعدادات السباق**, even while paused. The game remembers your choice on this browser when local storage is enabled.

Build the game with `npm ci` and `npm run build`, or download the HTML from the [latest release](https://github.com/n201n/fayfa-rush/releases/latest). Open **Fayfa Rush.html** in Chrome or Edge with hardware acceleration enabled. The game needs WebGL 2. Everything for play is inside the HTML, including the sounds, shaders, fonts, models and textures. It runs offline without a server or an installation. Press F for full screen.

- Use **Start race** or Enter. Hold W or the up arrow through the countdown. Lift or brake before a hairpin, turn toward the apex and accelerate out.
- The arrows beside the event name switch between **Summit sprint**, **Valley descent**, **Uphill time trial** and **Downhill time trial**. Sprints have five opponents. Time trials can show a ghost of your previous best.
- In **Race setup**, Tour helps with steering and braking. Sport leaves the brakes to you. Expert reduces steering assistance and gives the rivals a faster pace.
- Afterglow is the default. Press T or click the weather at the bottom of the title screen to try another sky. The road holds water in all six presets. **After rain** has deeper puddles and less grip. **Midnight** shows the village lights, the cars’ headlamps and their reflections. **Sunshower** adds falling rain, moving ripples and a shaft of low sunlight. It uses the wetter grip settings.
- Chase another car closely or drift to charge boost. Crossing a sector gate restores 23%. The turn indicator shows which way to steer, the distance to the corner and when to brake.
- Click the arrows by the car's name to choose **Saqr GT**, **Barq R** or **Nimr**, then click a colour dot to paint the car. Use Race setup for stripes, cameras, graphics and sound. The game has no music. Listen for birds at low speed. They are part of the ambient recording and have no visible models.
- Select **Flyover** for a demonstration. The opening shot descends over the village and the switchbacks. To see the contours in daylight, choose **Mountain air** before starting the flyover. Press **5** to see the tyre spray or **6** to sit behind the wheel. Both shortcuts work while racing and watching a replay.
- Use **Performance** if the game slows down. Auto adjusts resolution during the race. High and Ultra favour visual detail. Turn **Motion blur** off in Race setup if you prefer crisp edges while driving. Photos are always sharp unless you choose depth of field. The HDR passes use half-float buffers where supported. The screen output is tone-mapped to standard display range.

تبدأ اللعبة بالعربية. للتبديل إلى الإنجليزية، اختر English في أعلى القائمة الرئيسية أو غيّر «اللغة» من «إعدادات السباق». يحفظ المتصفح اختيارك تلقائيًا. اختر «إعدادات السباق» لتغيير الأجواء ومستوى الصعوبة. اختر «جولة» للمساعدة في الفرملة والتوجيه. اضغط «ابدأ السباق» ثم استخدم الأسهم للقيادة. اضغط 5 لرؤية رذاذ الماء قرب العجلة، أو 6 للقيادة من مقعد السائق. افتح «وضع التصوير» لإيقاف المشهد وحفظ صورة.

| Action | Keyboard | Standard controller |
| --- | --- | --- |
| Accelerate and brake | W and S or ↑ and ↓ | RT and LT |
| Steer | A and D or ← and → | Left stick |
| Drift | Space while steering | A |
| Boost | Shift | X |
| Cycle cameras | C | Y |
| Look back | Hold Q | LB |
| Sweep wipers in driver’s seat | X | RB |
| Recover car | R | B |
| Pause or resume | Escape or P | Menu |
| Mute or full screen | M or F | Use the menu |
| Hide the race display | H | |
| Freeze for a photo | V | Pause and choose Photo mode |
| Garage at the title | V | Highlight Garage and press A |
| Start or stop video | O or the red circle | Select Record on the title screen |
| Setup or controls at the title | G or H | D-pad and A |

Use the number row to select **1** chase, **2** far chase, **3** bonnet, **4** bumper, **5** wheel or **6** driver's seat. The wheel mount changes side to avoid a wall or an opponent. It moves over the bonnet if both sides are blocked.

Audio starts automatically when allowed. If the browser requires interaction, tap or click anywhere. The game respects your saved mute setting.

The wipers sweep automatically when enough water lands on the windscreen from rain or another car’s tyres. A manual sweep works at rest or in motion.

## Drive on a phone or iPad

Open the game in a current mobile browser with WebGL 2. If your phone opens downloaded HTML in a file preview, open the browser version from a static web host. Use landscape for the widest view. Start race requests fullscreen and landscape where available. When the phone stays in portrait, hold it with the top edge to your left. The entire game, including the touch targets, turns sideways automatically.

- Steer with your left thumb. Hold **Gas** with your right thumb. Slide onto **Brake**, **Drift** or **Boost** without lifting. Drift and boost keep the accelerator down. **Auto gas** holds it for you until you tap it again. Braking takes priority.
- Hold the mirror to look behind. Tap the camera to change view. The wiper button appears in the driver's seat. Use **Pause** to recover the car or change settings.
- Steering and pedal controls appear on phones and iPads, including iPadOS Safari in desktop mode. Hold the device sideways. The game rotates the interface if the browser stays in portrait. Computers retain keyboard and controller input.
- Auto and Performance on phones and iPads use smaller foliage maps, compact mesh data, and shorter detail distances. Start with Auto. On slower devices try Performance and turn off motion blur. Recording adds work for the device.

على الجوال، أمسك الهاتف بالعرض. إذا ظلّت الشاشة عمودية، اجعل أعلى الهاتف على يسارك. وجّه السيارة بإبهامك الأيسر واستخدم دواسة الوقود بإبهامك الأيمن. يمكنك تفعيل «تسارع تلقائي» والضغط على الفرامل عند الحاجة. اضغط على الدائرة الحمراء لبدء التسجيل ثم اضغط عليها مجددًا واختر «حفظ الفيديو».

## Garage

Select **Garage** from the title screen. Drag to orbit and pinch or scroll to zoom. Use the camera to see the front, side, wheels, rear and roof. Try the paint colours with Street, Works or Peaks graphics. Select Blade, Turbine or Mesh wheels, or toggle the stripes. Use **Race** to go directly to the grid. The three cars share handling, grip and timing so the cosmetic choices leave your best runs comparable.

On a keyboard, use left and right to switch cars, W A S D to orbit, C for the next shot, Z for rotation, T for lighting, L for the livery, R for wheels, X for stripes and P to save a clean PNG. Escape returns to the title screen.

## Record a video

Tap the **red circle** or press **O** at the title, in the garage, during a race or in a replay. Use the same control to stop. The clip contains the rendered scene and game audio with the touch buttons and interface omitted. It uses the game canvas and audio mix only. There is no microphone, camera, screen capture or upload.

Review the result and choose **Save video**. Use **Share** if the browser offers file sharing. The **Clips** button reopens recordings from this session. Save anything you want to keep before refreshing or closing the game. Pausing the race suspends capture. The finish line ends capture automatically.

Video requires the browser's MediaRecorder and canvas capture APIs. The game prefers MP4 and can fall back to WebM. Capture targets up to 30 frames per second, 1280 × 720 on phones and iPads and 1920 × 1080 on computers, preserving the game's aspect ratio. The frame size stays constant through rotations and changes in graphics quality. Local memory, browser encoding support and available performance limit recording length and smoothness.

## Replay, photos and records

Pause after two seconds of racing for instant replay. The results screen offers a replay of the whole run. The replay stores car movement in memory until you restart or return to the menu. It is independent of the videos in Clips. Space toggles playback, C changes camera, left and right skip five seconds, H hides controls and V opens Photo mode. The download button saves the current frame without the interface.

In Photo mode, drag or use the arrows to orbit. Zoom with the wheel or W and S. C changes the shot. B changes the depth of field. Use the square bracket keys to change exposure in quarter stops. I switches the diffuse bounce contribution off and on with the sun, sky, view and exposure held steady. This comparison needs floating-point render targets. T previews each sky while holding the camera and the vehicle poses fixed. The light, fog and road material change for the photo. Your timed run keeps its original grip, water simulation and conditions. H hides the controls. On desktop, K switches between the current render size and a high-resolution PNG fitted to 3840 × 2160, keeping the original aspect ratio. Enter saves the PNG. Escape restores the race lighting and returns to the previous screen.

Settings and personal bests use browser local storage. Records are separate for each event, road condition and difficulty. Time trials also save a compact racing line. Storage for local files depends on the browser. Moving the HTML, using a different browser or clearing its data can make a previous record unavailable.

## Build and test

Use Node.js 22 or newer. Install dependencies in the extracted folder. The first install may need network access. The game and subsequent builds are self-contained once the dependencies are available.

```sh
npm ci
npm test
npm run build
```

The build creates **Fayfa Rush.html** here. The optional `npm run dev` builds **debug.html** with the live game available as `window.game` for inspection. The Node tests cover the route, terrain, path placement, physics, gearbox, four contact patches, water, rain impacts, wiper coverage, camera motion, stopping positions, reflection plane, lamps, wheel camera, ghost, replay, car geometry, mobile orientation, device detection and video metadata. Use a WebGL 2 browser to check rendering and audio.

## Rebuilding the highlands

The ready-to-play build includes a compressed height field and moisture map. To rebuild that data from the supplied elevation sample, run the following commands from the project folder after installing the dependencies.

```sh
node terrain/sculpt.mjs
node terrain/stats.mjs
npm test
npm run build
```

The 929 × 929 sample in `terrain/highlands.hgt` comes from [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/). SRTM data courtesy of the U.S. Geological Survey. To extract the sample again from the original [N17E043 tile](https://s3.amazonaws.com/elevation-tiles-prod/skadi/N17/N17E043.hgt.gz), pass the downloaded file path to `node terrain/subset.mjs`. This step is optional.

The terrain builder fits the mountain road to the sampled relief, models runoff and erosion, then stabilises the cut slopes. At load time the game grades the building sites, protects the triangles beneath each foundation and finds routes for smaller village roads and footpaths. Stone terraces follow contours across the resulting surface. The two-metre spacing near the road is a rendering grid. The original radar measurements are much more widely spaced.

The game uses several levels of detail. Nearby trees have trunk meshes and groups of branches viewed from three directions. The more distant canopy uses simpler meshes. A visibility test uses the relief between the camera and each landscape patch. Neighbouring patches share their detailed boundary edges even when their interiors use different resolutions.

## Implementation

| Modules under src | Purpose |
| --- | --- |
| main, ui, core | Loading, controls, time stepping, English and Arabic interface, camera selection and rendering |
| track, race, water | Banked route in metres, 120 Hz arcade physics, opponents, shifts, grip, per-wheel water depth and best-run ghost |
| land, range, relief, sight, outcrops | Relief, terrain sampling, rock faces, visibility and levels of detail |
| sites, paths, lanes, towns, compounds, terraces, groves | Hill villages, stone towers, connecting paths, terraces and orchards |
| botany, branches, flora, breeze | Vegetation, tree models and wind animation |
| highway, verge, runoff, fittings, paddock | Bridges, retaining walls, drains, guardrails, signs and service areas |
| auto, coach, bodywork, glasshouse, fascia, stern, distanceCar | Procedural car bodies, interior details, lighting, aero and distant silhouettes |
| runningGear, rims, exhaust, lacquer, finishes, livery | Suspension, wheels, boost plumes, paint, vinyl, water beads and local reflections |
| garage, handset, compact | Garage camera, phone rotation, simultaneous touches and mobile geometry |
| clips, webm | Local game video, audio output, clip preview and file export |
| cabin, driver, mount, cluster, window, splatter, wipers | Driver view, steering animation, live mirrors and instruments, wheel clearance, windscreen impacts and wipers |
| light, clouds, patina, materials, shutter | HDR lighting, sky panoramas, material maps, shadows, bloom, colour, exposure and motion blur |
| bounce, daylight, volume, valleyMist, banks, lamplight | Height-field irradiance bake, valley shadow map, shadowed mist near the car and over the valley, ambient occlusion, beams and street lighting |
| tarmac, mirror | Wet roughness, road repairs and markings, and a moving obliquely clipped reflection camera |
| effects, airborne, shower, impacts, wake, atomise, spray | Ambient particles, rain, ripple shading, spray sheets, droplets, wheel tracks and fine mist |
| cinema, photo, lens | Recorded poses, demo driving, multiple replay angles and still photography |
| sound, waves | Web Audio playback using recorded engine speeds, ignition, tyres, water, air and mechanical effects |

The lighting cache samples an overhead elevation and albedo pass with a terrain horizon test, then integrates two passes of diffuse exchange. It approximates overhangs and uses the topmost surface. Local reflections use a plane fitted to the nearby grade and camber. Reflections fade to sky lighting where the road curves away. Motion blur reconstructs positions from scene depth and reprojects them through the last camera. Local vehicle bounds give the racers their own trajectories. These choices keep rendering interactive on a moving mountain course. Low clouds occupy a three-dimensional density field 5.824 km across. The main camera integrates light through the moving fog up to the first visible surface so cloud edges follow the trees and slopes. The reflection cameras use the simpler distance haze. The atmosphere and material shaders are real-time approximations.

Audio uses speed-matched recording loops and crossfades driven by throttle, transmission, vehicle position, road water and the selected camera. Both the game and the preview use the same mixer. The source archive includes all prepared game assets. For the original recordings, scans, foliage and sky assets, see [media credits](../assets/ACKNOWLEDGMENTS.md) and **Controls → Credits**. Third-party software and font licences are in the licences folder and embedded in the HTML.
