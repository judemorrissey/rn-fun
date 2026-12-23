// see also: https://docs.swmansion.com/react-native-reanimated/docs/guides/testing/
jest.mock('react-native-worklets', () =>
  require('react-native-worklets/src/mock'),
);

require('react-native-reanimated').setUpTests();
