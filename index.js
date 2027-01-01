"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.worldChoices = exports.layRivers = exports.rollSettings = exports.generateWorld = exports.settingsOf = exports.RandomWorldGenerator = void 0;
var RandomWorldGenerator_1 = require("./RandomWorldGenerator");
Object.defineProperty(exports, "RandomWorldGenerator", { enumerable: true, get: function () { return RandomWorldGenerator_1.RandomWorldGenerator; } });
Object.defineProperty(exports, "settingsOf", { enumerable: true, get: function () { return RandomWorldGenerator_1.settingsOf; } });
var generateWorld_1 = require("./lib/generateWorld");
Object.defineProperty(exports, "generateWorld", { enumerable: true, get: function () { return generateWorld_1.generateWorld; } });
Object.defineProperty(exports, "rollSettings", { enumerable: true, get: function () { return generateWorld_1.rollSettings; } });
var layRivers_1 = require("./lib/layRivers");
Object.defineProperty(exports, "layRivers", { enumerable: true, get: function () { return layRivers_1.layRivers; } });
var worldChoices_1 = require("./worldChoices");
Object.defineProperty(exports, "worldChoices", { enumerable: true, get: function () { return worldChoices_1.worldChoices; } });
//# sourceMappingURL=index.js.map