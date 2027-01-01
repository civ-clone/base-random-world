import { WorldChoice } from '@civ-clone/core-world-generator/Rules/WorldChoices';
/**
 * What a game may choose about its random world, for a rule set's `WorldChoices` rule: the game options `settingsOf`
 *  reads, any of which is rolled for when it's unset.
 */
export declare const worldChoices: () => WorldChoice[];
export default worldChoices;
