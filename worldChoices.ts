import { WorldChoice } from '@civ-clone/core-world-generator/Rules/WorldChoices';

// A choice of three, whose values are numbered from -1 to 1.
const choice = (
  key: string,
  ...values: [string, string, string]
): WorldChoice => ({
  key,
  values: values.map((name, index) => ({ key: name, value: index - 1 })),
});

/**
 * What a game may choose about its random world, for a rule set's `WorldChoices` rule: the game options `settingsOf`
 *  reads, any of which is rolled for when it's unset.
 */
export const worldChoices = (): WorldChoice[] => [
  choice('landMass', 'small', 'normal', 'large'),
  choice('landForm', 'archipelago', 'varied', 'continents'),
  choice('climate', 'dry', 'normal', 'wet'),
  choice('temperature', 'cool', 'temperate', 'warm'),
  choice('worldAge', 'young', 'middle', 'old'),
];

export default worldChoices;
