module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // graphql 17 uses `export * as`, which the preset does not transform
    '@babel/plugin-transform-export-namespace-from',
    // must be listed last
    'react-native-worklets/plugin',
  ],
};
