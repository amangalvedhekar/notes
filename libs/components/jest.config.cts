/// <reference types="jest" />
/// <reference types="node" />
const { createReactNativeJestConfig } = require('../../jest.base.cts');

module.exports = {
  ...createReactNativeJestConfig(__dirname),
  displayName: '@amangalvedhekar/components',
  testPathIgnorePatterns: ['/node_modules/', '/out-tsc/'],
  coverageDirectory: '../../coverage/libs/components',
};
