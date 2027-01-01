import WorldGrid from './worldGrid';
export type Setting = -1 | 0 | 1;
/** What a new game chooses about its world, each from -1 to 1 (`setup_custom_world`). */
export interface WorldSettings {
  /** How much land: small, normal or large. */
  landMass: Setting;
  /** How it lies: an archipelago, varied, or continents. */
  landForm: Setting;
  /** Arid, normal or wet. */
  climate: Setting;
  /** Cool, temperate or warm. */
  temperature: Setting;
  /** Three, four or five billion years. */
  age: Setting;
}
/** How a game's worlds differ from Civilization II's. */
export interface WorldStyle {
  /**
   * As many islets, and as much ageing and smoothing, for each tile on a map of any size, where the original has the same number
   *  on all of them: a large map has hardly a Mountain.
   */
  evenly?: boolean;
  /** How much of the world is land, from 0 to 1, where there's a small, normal and large land mass. About: gaps are filled after. */
  land?: readonly [number, number, number];
  /** `false` for no Glacier along the top and bottom, which would join the land near them. */
  poles?: boolean;
  /** `false` for none, and no land changed by them: for a game that has rivers of its own. */
  rivers?: boolean;
  /**
   * A young world has the most Hills and Mountains, and an old one the fewest. In the original it's the other way round. Only
   *  the ageing is turned about: smoothing already evens a young world into ranges, and leaves an old one's land mixed.
   */
  youngIsRough?: boolean;
}
export interface GeneratedWorld {
  /** Each tile's terrain, as its number in `terrains`, row by row. */
  terrain: Uint8Array;
  /** 1 on each tile with a river. */
  river: Uint8Array;
}
/**
 * The settings of a world nobody chose any for: each at random, but the land's form is varied two times in three, and
 *  otherwise goes with how much there is of it (`game_setup.cpp` `setup_net_random_world`, and the same for a game alone). Any that are `chosen` are kept, and not
 *  rolled for.
 */
export declare const rollSettings: (
  randomNumberGenerator: () => number,
  chosen?: Partial<WorldSettings>
) => WorldSettings;
/** A world on `grid`, as `settings` say, from `randomNumberGenerator`'s rolls: Civilization II's, but for its `style`. */
export declare const generateWorld: (
  grid: WorldGrid,
  settings: WorldSettings,
  randomNumberGenerator: () => number,
  style?: WorldStyle
) => GeneratedWorld;
export default generateWorld;
