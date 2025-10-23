import React, { useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Image, Text, View } from 'react-native';
import { getTabBarStyle, tabBarItemStyle } from './styles';
import TabBarIcon from '../../common/components/TabBarIcon';
import { bottomTabs } from '../../common/constants/tabs';

// --- Example Screens ---
function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>🏠 Home</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>👤 Profile</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>⚙️ Settings</Text>
    </View>
  );
}

// --- Navigator ---
const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      tabBarStyle: getTabBarStyle(),
      tabBarItemStyle: [tabBarItemStyle],
    }),
    [],
  );

  const tabScreensWithOptions = useMemo(
    () =>
      bottomTabs.map(item => {
        const tabOptions = {
          tabBarLabel: () => null,
          tabBarIcon: ({ focused }: { focused: boolean }) => (
            <TabBarIcon
              focused={focused}
              title={item.name}
              activeImage={item.activeImage}
              inactiveImage={item.inactiveImage}
            />
          ),
          // tabBarButton: (props: any) => <AnimatedTabButton {...props} />,
        };

        return (
          <Tab.Screen
            key={item.name}
            name={item.name}
            component={item.component as any} // TODO: FIX TYPE
            options={tabOptions}
            initialParams={
              ('initialParams' in item ? item.initialParams : {}) as any
            }
          />
        );
      }),
    [bottomTabs],
  );

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      {tabScreensWithOptions}
    </Tab.Navigator>
  );
}
