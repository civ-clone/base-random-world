import { GeneratedRivers } from '../RandomWorldGenerator';
import Terrain from '@civ-clone/core-terrain/Terrain';
import TerrainFeature from '@civ-clone/core-terrain-feature/TerrainFeature';
import { TerrainFeatureRegistry } from '@civ-clone/core-terrain-feature/TerrainFeatureRegistry';
import World from '@civ-clone/core-world/World';
/** Lays the rivers `world` was made with, as `River` features of its tiles' terrains. */
export declare const layRivers: (
  world: World,
  generatedRivers: GeneratedRivers,
  River: new (terrain: Terrain) => TerrainFeature,
  terrainFeatureRegistry: TerrainFeatureRegistry
) => void;
export default layRivers;
