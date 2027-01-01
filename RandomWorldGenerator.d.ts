import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import { WorldSettings } from './lib/generateWorld';
import { Engine } from '@civ-clone/core-engine/Engine';
import Generator from '@civ-clone/core-world-generator/Generator';
import Terrain from '@civ-clone/core-terrain/Terrain';
/**
 * Which tiles of a game's random world have a river, by their place in it (`y * width + x`), for its `Shaped` rule to
 *  lay. A generator can only hand its world a terrain for each tile, so whoever registers the generator gives the
 *  game's two rules the same one. By place, not by terrain, so another `Shaped` rule may change a tile's terrain first.
 */
export type GeneratedRivers = Set<number>;
/** What a rule set makes its random worlds of. */
export interface RandomWorld {
  /** What the generator's `id()` says, and so what a world made from it records (`World#generatorId()`). */
  id: string;
  /** Whether its rivers are made with its land, as they are unless this is `false`. */
  rivers?: boolean;
  /** The class of each terrain, in the order of `terrains`. */
  terrainTypes: readonly (typeof Terrain)[];
}
/**
 * A random world (`lib/generateWorld`), on any of the grids. The options `landMass`, `landForm`, `climate`,
 *  `temperature` and `age` (`WorldSettings`, each from -1 to 1) are the choices for a customised world; one that isn't
 *  given is chosen at random. The rivers are for the world's `Shaped` rule to lay.
 */
export declare class RandomWorldGenerator extends Generator {
  private _generatedRivers;
  private _randomNumberGenerator;
  private _randomWorld;
  private _ruleRegistry;
  constructor(
    height: number,
    width: number,
    options: {
      [key: string]: any;
    },
    randomWorld: RandomWorld,
    ruleRegistry?: RuleRegistry,
    randomNumberGenerator?: () => number,
    generatedRivers?: GeneratedRivers
  );
  id(): string;
  generate(): Promise<Terrain[]>;
  /** The settings that were given. */
  settings(): Partial<WorldSettings>;
}
/** The settings a game's options hold for its random world (`worldChoices`), as the generator's. */
export declare const settingsOf: (engine: Pick<Engine, 'option'>) => {
  [setting: string]: unknown;
};
export default RandomWorldGenerator;
