import type {Config} from '@jest/types';

const config: Config.InitialOptions = {
  preset: '@react-native/jest-preset',
  resolver: './src/jest/resolver.js',
  rootDir: '../../',
  setupFiles: [
    './node_modules/react-native-gesture-handler/jestSetup.js',
    './src/jest/setup.ts',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native(-.*)?|@react-native(-community)?|@react-navigation)/)',
  ],
  verbose: true,
};

export default config;
