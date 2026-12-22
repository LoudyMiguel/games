# Games

Browser games, one folder for each game, published with GitHub Pages.

**Play them all:** https://loudymiguel.github.io/games/

## Games

None published yet.

<!-- One line for each game:
- [Game name](https://loudymiguel.github.io/games/games/game-name/): what you do in it. Kind. Works on a phone: yes/no.
-->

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
