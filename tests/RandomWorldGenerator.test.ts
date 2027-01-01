import RandomWorldGenerator, {
  GeneratedRivers,
  settingsOf,
} from '../RandomWorldGenerator';
import { Land, Water } from '@civ-clone/core-terrain/Types';
import { OCEAN, TERRAINS } from '../terrains';
import { Engine } from '@civ-clone/core-engine/Engine';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Terrain from '@civ-clone/core-terrain/Terrain';
import TerrainFeature from '@civ-clone/core-terrain-feature/TerrainFeature';
import { TerrainFeatureRegistry } from '@civ-clone/core-terrain-feature/TerrainFeatureRegistry';
import World from '@civ-clone/core-world/World';
import { createRng } from '@civ-clone/core-random';
import { expect } from 'chai';
import { layRivers } from '../lib/layRivers';
import { worldChoices } from '../worldChoices';

class Ground extends Land {}
class Sea extends Water {}
class River extends TerrainFeature {}

const terrainTypes = Array.from({ length: TERRAINS }, (_, type) =>
    type === OCEAN ? Sea : Ground
  ),
  made = (
    options: { [key: string]: any } = {},
    rivers: GeneratedRivers = new Set(),
    seed: number = 1
  ): RandomWorldGenerator =>
    new RandomWorldGenerator(
      40,
      30,
      options,
      { id: 'test-world', terrainTypes },
      new RuleRegistry(),
      createRng(seed),
      rivers
    );

describe('RandomWorldGenerator', function (): void {
  this.timeout(120000);

  it('makes a world of the terrains it is given, and says whose it is', async (): Promise<void> => {
    const generator = made(),
      terrain = await generator.generate();

    expect(generator.id()).to.equal('test-world');
    expect(terrain.length).to.equal(40 * 30);
    expect(
      terrain.every((type) => type instanceof Ground || type instanceof Sea)
    ).to.equal(true);
    expect(terrain.some((type) => type instanceof Ground)).to.equal(true);
    expect(terrain.some((type) => type instanceof Sea)).to.equal(true);
  });

  it('makes the same land without rivers, but for what they would have changed', async (): Promise<void> => {
    const rivers: GeneratedRivers = new Set(),
      dry = await new RandomWorldGenerator(
        40,
        30,
        {},
        { id: 'test-world', rivers: false, terrainTypes },
        new RuleRegistry(),
        createRng(1),
        rivers
      ).generate();

    // The poles are made after the rivers, and so from other rolls.
    const land = (terrain: Terrain[]): boolean[] =>
      terrain.slice(2 * 30, -2 * 30).map((type) => type instanceof Ground);

    expect(rivers.size).to.equal(0);
    expect(land(dry)).to.eql(land(await made().generate()));
  });

  it('keeps to -1, 0 or 1 what it is told, and leaves out the rest', (): void => {
    expect(
      made({ landMass: '1', landForm: -5, climate: 0.2, age: 'old' }).settings()
    ).to.eql({
      landMass: 1,
      landForm: -1,
      climate: 0,
      temperature: undefined,
      age: undefined,
    });
  });

  it('reads the options that the choices are for', (): void => {
    const engine = new Engine(new RuleRegistry());

    worldChoices().forEach(({ key, values }, index) =>
      engine.setOption(key, values[index % 3].value)
    );
    expect(settingsOf(engine)).to.eql({
      landMass: -1,
      landForm: 0,
      climate: 1,
      temperature: -1,
      age: 0,
    });
  });

  it('lays the rivers it made, where it made them', async (): Promise<void> => {
    const rivers: GeneratedRivers = new Set(),
      features = new TerrainFeatureRegistry(),
      world = new World(made({}, rivers));

    await world.build();
    layRivers(world, rivers, River, features);
    expect(rivers.size).to.be.greaterThan(0);
    expect(
      world
        .filter((tile) => features.getByTerrain(tile.terrain()).length === 1)
        .map((tile) => tile.y() * world.width() + tile.x())
        .sort((a, b) => a - b)
    ).to.eql([...rivers].sort((a, b) => a - b));
  });
});
