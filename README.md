# Games

Browser games, one folder for each game, published with GitHub Pages.

**Play them all:** https://loudymiguel.github.io/games/

## Games

- [Tempest Rescue](https://loudymiguel.github.io/games/games/tempest-rescue/): steer a rescue boat through a giant storm: save crews, light beacons, climb a huge wave and fight a sea machine. Action. Works on a phone: yes, a recent one is best. Made by Loudy Miguel, built on the open source sea of Storm Passage by Heldeneye ([credits](games/tempest-rescue/CREDITS.md)).
- [Steel Uprising](https://loudymiguel.github.io/games/games/steel-uprising/): fight in first person as a robot: team battles in a glass garden, a snowy station and a harbour, or survival waves at night. Action. Works on a phone: yes, a recent one is best. Made by Loudy Miguel, built on the open source code of Riposte: Frontline and Breachline ([credits](games/steel-uprising/CREDITS.md)).
- [Frostline Sniper](https://loudymiguel.github.io/games/games/frostline-sniper/): lie on a snowy ridge and hit cyber machines up to a kilometre away. Read the wind, hold your breath and beat a giant serpent. Action. Works on a phone: yes, a recent one is best. Made by Loudy Miguel ([credits](games/frostline-sniper/CREDITS.md)).
- [Rail Raider](https://loudymiguel.github.io/games/games/rail-raider/): run the roof of a desert train as a pirate. Jump, slide, shoot cyber machines and birds, and beat a giant scorpion. Action. Works on a phone: yes. Made by Loudy Miguel ([credits](games/rail-raider/CREDITS.md)).
- [Wind-Up Run](https://loudymiguel.github.io/games/games/wind-up-run/): guide a wind-up robot across floating islands. Jump, swing, grab coins and flatten cyber chompers. Adventure. Works on a phone: yes. Made by Pranshul Chandhok, adapted here ([credits](games/wind-up-run/CREDITS.md)).
- [Mountain Rush](https://loudymiguel.github.io/games/games/mountain-rush/): race five rivals up a wet mountain road at sunset. Drift, boost and beat your best time. Racing. Works on a phone: yes, a recent one is best. Made by NawafAi, adapted here ([credits](games/mountain-rush/CREDITS.md)).
- [Robot Siege](https://loudymiguel.github.io/games/games/robot-siege/): hold a sunlit factory against waves of cyber robots. Aim, dash, pick upgrades and beat the Colossus. Action. Works on a phone: yes. Made by Loudy Miguel ([credits](games/robot-siege/CREDITS.md)).
- [Solana Bay](https://loudymiguel.github.io/games/games/solana-bay/): drive fast cars, explore a city by the sea, take on jobs and fight cyber robots in an arena. Action. Works on a phone: yes, a recent one is best. Made by oxomkbk, adapted here ([credits](games/solana-bay/CREDITS.md)).

## How to add a game

1. Make a folder: `games/<game-name>/`. Use lowercase letters, numbers and dashes, like `snake-rush`. Never rename it after it is published, because its link would break.
2. Put these files in it:
   - `index.html` opens and plays the game
   - `thumbnail.png` is a real screenshot of play, 1280 x 720, under 1 MB
   - `game.json` describes it:

     ```json
     {
       "name": "Snake Rush",
       "about": "Steer a hungry snake, eat apples and do not bite your own tail.",
       "kind": "action",
       "phone": true,
       "maker": "Loudy Miguel",
       "page": ""
     }
     ```

   - its own js, css, images and sounds
3. Add the folder name to the `GAMES` list in the main `index.html`.
4. Add the game to the list above.

The full rules are in [CLAUDE.md](CLAUDE.md).
