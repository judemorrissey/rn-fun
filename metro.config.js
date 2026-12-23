const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    // resolves `components`, `lib` and `screens` by their package.json names
    enableGlobalPackages: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
