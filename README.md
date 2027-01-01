# base-random-world

The random worlds of civ-clone's Civilization II and III: land raised a mass at a time, its terrain by latitude and
rainfall, aged and smoothed, with rivers and poles, on the square, hexagonal and staggered isometric grids.

- `RandomWorldGenerator` is the generator. A rule set gives it an id and the class of each of its eleven terrains
  (`terrains`), and lays the rivers itself once the world is there (`lib/layRivers`), or
  has none made (`rivers: false`) and brings its own. `land`, `evenly`, `poles` and `youngIsRough` are for worlds unlike Civilization II's
  (`WorldStyle`).
- `worldChoices` are what a game may choose of it: how much land and how it lies, climate, temperature and age. They are
  the game options `landMass`, `landForm`, `climate`, `temperature` and `worldAge`, each from -1 to 1, which
  `settingsOf` reads. Any that is unset is rolled for.
- `lib/generateWorld` makes Civilization II's own worlds, tile for tile, from its random numbers on its grid.

It registers nothing by itself.
