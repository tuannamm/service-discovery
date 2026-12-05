const { baseConfig } = require('@lib-infrastructure/jest-preset');
module.exports = { ...baseConfig, rootDir: __dirname,
  transform: { '^.+\\.tsx?$': [require.resolve('ts-jest'), { tsconfig: '<rootDir>/tsconfig.spec.json' }] },
  moduleNameMapper: { ...baseConfig.moduleNameMapper, '^(\\.{1,2}/.*)\\.js$': '$1' } };
