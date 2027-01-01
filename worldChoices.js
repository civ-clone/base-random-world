"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.worldChoices = void 0;
// A choice of three, whose values are numbered from -1 to 1.
const choice = (key, ...values) => ({
    key,
    values: values.map((name, index) => ({ key: name, value: index - 1 })),
});
/**
 * What a game may choose about its random world, for a rule set's `WorldChoices` rule: the game options `settingsOf`
 *  reads, any of which is rolled for when it's unset.
 */
const worldChoices = () => [
    choice('landMass', 'small', 'normal', 'large'),
    choice('landForm', 'archipelago', 'varied', 'continents'),
    choice('climate', 'dry', 'normal', 'wet'),
    choice('temperature', 'cool', 'temperate', 'warm'),
    choice('worldAge', 'young', 'middle', 'old'),
];
exports.worldChoices = worldChoices;
exports.default = exports.worldChoices;
//# sourceMappingURL=worldChoices.js.map