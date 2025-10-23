import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  FORGET_PASSWORD_SCREEN,
  GET_START_SCREEN,
  LOGIN_SCREEN,
  MAIN_SCREEN,
} from './types/constants';
import { RootStackParamList } from './types/types';
import BootSplash from 'react-native-bootsplash';
import BottomTabs from './BottomTabsNavigation/BottomTabs';
import { HomeNavigation } from '../modules/Home/navigation/main';
import { AccountNavigation } from '../modules/Account/navigation/main';
import { CartNavigation } from '../modules/Cart/navigation/main';
import { SavedNavigation } from '../modules/Saved/navigation/main';
import { SearchNavigation } from '../modules/Search/navigation/main';
import { AuthNavigation } from '../modules/Auth/navigation/main';

export const MainNavigator = createNativeStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  return (
    <NavigationContainer onReady={() => BootSplash.hide({ fade: true })}>
      <MainNavigator.Navigator
        initialRouteName={MAIN_SCREEN}
        screenOptions={{ headerShown: false }}
      >
        {AuthNavigation()}
        <MainNavigator.Screen name={MAIN_SCREEN} component={BottomTabs} />
        {HomeNavigation()}
        {AccountNavigation()}
        {CartNavigation()}
        {SavedNavigation()}
        {SearchNavigation()}
      </MainNavigator.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigation;
