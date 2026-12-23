/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * Generated with the TypeScript template
 * https://github.com/react-native-community/react-native-template-typescript
 *
 * @format
 */

import type {NativeStackNavigationOptions} from '@react-navigation/native-stack';
import type {RootStackParams} from 'screens/types';

import * as React from 'react';
import {StatusBar} from 'react-native';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from 'screens/Home';
import JudeHome from 'screens/JudeHome';
import KenHome from 'screens/KenHome';
import MatthewHome from 'screens/MatthewHome';
import SemaHome from 'screens/SemaHome';
import VeronicaHome from 'screens/VeronicaHome';
import BlaireHome from 'screens/BlaireHome';
import GraphqlExample from 'screens/GraphqlExample';

// on iOS the native stack controls the status bar, not `<StatusBar />`
const SCREEN_OPTIONS: NativeStackNavigationOptions = {statusBarStyle: 'light'};

const Stack = createNativeStackNavigator<RootStackParams>();

const App = () => {
  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar barStyle={'light-content'} />
      <Stack.Navigator initialRouteName="Home" screenOptions={SCREEN_OPTIONS}>
        <Stack.Screen component={Home} name="Home" />
        <Stack.Screen component={JudeHome} name="JudeHome" />
        <Stack.Screen component={KenHome} name="KenHome" />
        <Stack.Screen component={MatthewHome} name="MatthewHome" />
        <Stack.Screen component={SemaHome} name="SemaHome" />
        <Stack.Screen component={VeronicaHome} name="VeronicaHome" />
        <Stack.Screen component={BlaireHome} name="BlaireHome" />
        <Stack.Screen component={GraphqlExample} name="GraphqlExample" />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
