const { baseConfig } = require('@lib-infrastructure/jest-preset');
module.exports = { ...baseConfig, rootDir: __dirname,
  transform: { '^.+\\.tsx?$': [require.resolve('ts-jest'), { tsconfig: '<rootDir>/tsconfig.spec.json' }] },
  testMatch: ['<rootDir>/**/*.integration.spec.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleNameMapper: { ...baseConfig.moduleNameMapper, '^(\\.{1,2}/.*)\\.js$': '$1' } };
