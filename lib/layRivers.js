"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.layRivers = void 0;
/** Lays the rivers `world` was made with, as `River` features of its tiles' terrains. */
const layRivers = (world, generatedRivers, River, terrainFeatureRegistry) => world
    .filter((tile) => generatedRivers.has(tile.y() * world.width() + tile.x()))
    .forEach((tile) => {
    terrainFeatureRegistry.register(new River(tile.terrain()));
    // Anything that asked for the tile's yields before asks again.
    tile.clearYieldCache(null);
});
exports.layRivers = layRivers;
exports.default = exports.layRivers;
//# sourceMappingURL=layRivers.js.map