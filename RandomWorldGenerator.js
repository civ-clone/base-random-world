"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settingsOf = exports.RandomWorldGenerator = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const generateWorld_1 = require("./lib/generateWorld");
const Generator_1 = require("@civ-clone/core-world-generator/Generator");
const worldGrid_1 = require("./lib/worldGrid");
const core_random_1 = require("@civ-clone/core-random");
/** A setting as an option may hold it: a number or a word for one, kept to -1, 0 or 1. `undefined` for anything else. */
const asSetting = (value) => {
    const number = value === null || value === undefined || value === '' ? NaN : Number(value);
    return Number.isNaN(number)
        ? undefined
        : Math.max(-1, Math.min(1, Math.round(number)));
};
/**
 * A random world (`lib/generateWorld`), on any of the grids. The options `landMass`, `landForm`, `climate`,
 *  `temperature` and `age` (`WorldSettings`, each from -1 to 1) are the choices for a customised world; one that isn't
 *  given is chosen at random. The rivers are for the world's `Shaped` rule to lay.
 */
class RandomWorldGenerator extends Generator_1.default {
    constructor(height, width, options, randomWorld, ruleRegistry = RuleRegistry_1.instance, randomNumberGenerator = core_random_1.instance, generatedRivers = new Set()) {
        super(height, width, { topologyId: 'staggered-iso', ...options });
        this._generatedRivers = generatedRivers;
        this._randomNumberGenerator = randomNumberGenerator;
        this._randomWorld = randomWorld;
        this._ruleRegistry = ruleRegistry;
    }
    id() {
        return this._randomWorld.id;
    }
    async generate() {
        const { rivers = true, terrainTypes } = this._randomWorld, { terrain, river } = (0, generateWorld_1.generateWorld)(new worldGrid_1.default(this.topology(), this.width(), this.height()), (0, generateWorld_1.rollSettings)(this._randomNumberGenerator, this.settings()), this._randomNumberGenerator, rivers);
        this._generatedRivers.clear();
        river.forEach((value, index) => {
            if (value) {
                this._generatedRivers.add(index);
            }
        });
        return Array.from(terrain, (type) => new terrainTypes[type](this._ruleRegistry));
    }
    /** The settings that were given. */
    settings() {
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
exports.RandomWorldGenerator = RandomWorldGenerator;
/** The settings a game's options hold for its random world (`worldChoices`), as the generator's. */
const settingsOf = (engine) => ({
    landMass: engine.option('landMass'),
    landForm: engine.option('landForm'),
    climate: engine.option('climate'),
    temperature: engine.option('temperature'),
    age: engine.option('worldAge'),
});
exports.settingsOf = settingsOf;
exports.default = RandomWorldGenerator;
//# sourceMappingURL=RandomWorldGenerator.js.map