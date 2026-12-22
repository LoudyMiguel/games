# Rules for this repo

This repo holds all my browser games, one folder for each game, published with GitHub Pages.

## Structure

```
/index.html              a simple page that lists every game with its picture and link
/.nojekyll               empty file
/README.md               the list of games and how to add one
/CLAUDE.md               these rules
/games/<game-name>/
    index.html           opens and plays the game
    thumbnail.png        1280 x 720, a real screenshot of play, under 1 MB
    game.json            name, about, kind, phone, maker, page
    (its own js, css, images and sounds)
```

## Rules for every game

- Folder names: lowercase letters, numbers and dashes, like snake-rush. Never rename a folder after it is published, because its link would break.
- It is a plain web page: no server, login, payment or ads. Fine for all ages.
- Relative paths only (./game.js, never /game.js).
- It can run inside a frame on another website.
- It fits a phone screen and works by touch, and also with a keyboard.
- Its saved data uses its own names, like snake-rush-best, because all the games share one address.
- If it needs a build step, publish the built files and keep the source in a "source" folder inside the game.
- game.json: name up to 40 characters; about 10 to 140 characters, plain words, what you do in the game; kind is one of action, puzzle, racing, strategy, adventure, simulation, learning; phone is true or false.

## Steps when adding or moving a game

1. Look at what is in the repo. Tell me your plan before you move or delete anything.
2. Search the files and the git history for passwords, API keys, .env files and personal data. If you find any, stop and tell me. Do not publish.
3. Put the game into the structure. Do not change how it plays.
4. Run the game from its folder and check that it loads with no errors and no missing files. Take the thumbnail from real play. If you cannot take a screenshot, tell me it is missing and do not make a fake one.
5. Add the folder name to the GAMES list in /index.html, and add the game to README.md.
6. Commit and push. If you can only push a branch, open a pull request and tell me to merge it into the main branch.
7. GitHub Pages must publish from the main branch, folder "/ (root)". If you cannot turn it on, give me the exact steps to do it on my phone. Tell me if the repo is private, because free GitHub Pages needs a public repo. Do not change that yourself.

## End with a summary

For each game give me:

- Name, About, Kind, Works on a phone
- Game link: https://loudymiguel.github.io/games/games/<game-name>/
- Picture link: https://loudymiguel.github.io/games/games/<game-name>/thumbnail.png
- Submit link, with every value URL-encoded:
  https://genxyzlab.org/games/submit#game=...&picture=...&name=...&about=...&kind=...&phone=yes&page=...
  (use phone=no if it needs a computer; leave out page if I have none)

Say which links you opened and saw working, and which only work after I merge or turn on Pages. Do not submit any form for me.
