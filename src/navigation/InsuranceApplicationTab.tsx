import * as React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Feather';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {colors} from '../utils/colors';

import Applications from '../features/pharmInsuarance/insurance/Applications';
import InsuranceService from '../features/pharmInsuarance/insurance/InsuranceService';

const Tab = createBottomTabNavigator();

const screenOptions = {
  headerShown: false,
};

const Stack = createNativeStackNavigator();

const tabNavScreenOptions = ({route}: any) => ({
  headerShown: false,
  tabBarIcon: ({focused, color, size}: any) => {
    let iconName;

    if (route.name === 'Applications') {
      iconName = 'check-circle';
      return <Icon name={iconName as string} size={size} color={color} />;
    } else if (route.name === 'Insurance Services') {
      iconName = 'cast';
    }
    return <Icon name={iconName as string} size={size} color={color} />;
  },
  tabBarActiveTintColor: colors.secondaryOrange,
  tabBarInactiveTintColor: 'gray',
});

export default function InsuranceApplicationStack() {
  return (
    <Tab.Navigator screenOptions={tabNavScreenOptions}>
      <Tab.Screen name="Applications" component={Applications} />
      <Tab.Screen name="Insurance Services" component={InsuranceService} />
    </Tab.Navigator>
  );
}
