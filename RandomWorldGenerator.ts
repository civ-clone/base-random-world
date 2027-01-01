import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  Setting,
  WorldSettings,
  generateWorld,
  rollSettings,
} from './lib/generateWorld';
import { Engine } from '@civ-clone/core-engine/Engine';
import Generator from '@civ-clone/core-world-generator/Generator';
import Terrain from '@civ-clone/core-terrain/Terrain';
import WorldGrid from './lib/worldGrid';
import { instance as rngInstance } from '@civ-clone/core-random';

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

/** A setting as an option may hold it: a number or a word for one, kept to -1, 0 or 1. `undefined` for anything else. */
const asSetting = (value: unknown): Setting | undefined => {
  const number =
    value === null || value === undefined || value === '' ? NaN : Number(value);

  return Number.isNaN(number)
    ? undefined
    : (Math.max(-1, Math.min(1, Math.round(number))) as Setting);
};

/**
 * A random world (`lib/generateWorld`), on any of the grids. The options `landMass`, `landForm`, `climate`,
 *  `temperature` and `age` (`WorldSettings`, each from -1 to 1) are the choices for a customised world; one that isn't
 *  given is chosen at random. The rivers are for the world's `Shaped` rule to lay.
 */
export class RandomWorldGenerator extends Generator {
  private _generatedRivers: GeneratedRivers;
  private _randomNumberGenerator: () => number;
  private _randomWorld: RandomWorld;
  private _ruleRegistry: RuleRegistry;

  constructor(
    height: number,
    width: number,
    options: { [key: string]: any },
    randomWorld: RandomWorld,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    randomNumberGenerator: () => number = rngInstance,
    generatedRivers: GeneratedRivers = new Set()
  ) {
    super(height, width, { topologyId: 'staggered-iso', ...options });

    this._generatedRivers = generatedRivers;
    this._randomNumberGenerator = randomNumberGenerator;
    this._randomWorld = randomWorld;
    this._ruleRegistry = ruleRegistry;
  }

  id(): string {
    return this._randomWorld.id;
  }

  async generate(): Promise<Terrain[]> {
    const { rivers = true, terrainTypes } = this._randomWorld,
      { terrain, river } = generateWorld(
        new WorldGrid(this.topology(), this.width(), this.height()),
        rollSettings(this._randomNumberGenerator, this.settings()),
        this._randomNumberGenerator,
        rivers
      );

    this._generatedRivers.clear();
    river.forEach((value, index) => {
      if (value) {
        this._generatedRivers.add(index);
      }
    });

    return Array.from(
      terrain,
      (type) => new terrainTypes[type](this._ruleRegistry)
    );
  }

  /** The settings that were given. */
  settings(): Partial<WorldSettings> {
    const { landMass, landForm, climate, temperature, age } = this.options();

    return {
      landMass: asSetting(landMass),
      landForm: asSetting(landForm),
      climate: asSetting(climate),
      temperature: asSetting(temperature),
      age: asSetting(age),
    };
  }
}

/** The settings a game's options hold for its random world (`worldChoices`), as the generator's. */
export const settingsOf = (
  engine: Pick<Engine, 'option'>
): { [setting: string]: unknown } => ({
  landMass: engine.option('landMass'),
  landForm: engine.option('landForm'),
  climate: engine.option('climate'),
  temperature: engine.option('temperature'),
  age: engine.option('worldAge'),
});

export default RandomWorldGenerator;
