import { GeneratedRivers } from '../RandomWorldGenerator';
import Terrain from '@civ-clone/core-terrain/Terrain';
import TerrainFeature from '@civ-clone/core-terrain-feature/TerrainFeature';
import { TerrainFeatureRegistry } from '@civ-clone/core-terrain-feature/TerrainFeatureRegistry';
import Tile from '@civ-clone/core-world/Tile';
import World from '@civ-clone/core-world/World';

/** Lays the rivers `world` was made with, as `River` features of its tiles' terrains. */
export const layRivers = (
  world: World,
  generatedRivers: GeneratedRivers,
  River: new (terrain: Terrain) => TerrainFeature,
  terrainFeatureRegistry: TerrainFeatureRegistry
): void =>
  world
    .filter((tile: Tile): boolean =>
      generatedRivers.has(tile.y() * world.width() + tile.x())
    )
    .forEach((tile: Tile): void => {
      terrainFeatureRegistry.register(new River(tile.terrain()));

      // Anything that asked for the tile's yields before asks again.
      tile.clearYieldCache(null);
    });

export default layRivers;
