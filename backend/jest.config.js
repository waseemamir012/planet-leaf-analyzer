module.exports = {
  testEnvironment: "node",
  setupFiles: ['<rootDir>/backend/jest.setup.js'],
  setupFilesAfterEnv: ['<rootDir>/backend/jest.setup.js'],
  transform: {
    '^.+\\.[tj]s?$': 'babel-jest',
    '^.+\\.mjs$': 'babel-jest'
  },
  transformIgnorePatterns: [],
  moduleFileExtensions: ['js', 'json', 'mjs']
};
