import * as React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Feather';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../features/home/Home';
import Services from '../features/services/Services';
import Ambulance from '../features/ambulance/Ambulance';
import Blog from '../features/blog/Blog';
import ViewBlog from '../features/blog/ViewBlog';
import {colors} from '../utils/colors';
import ViewAmbulance from '../features/ambulance/ViewAmbulance';

const Tab = createBottomTabNavigator();

const screenOptions = {
  headerShown: false,
};

const Stack = createNativeStackNavigator();

const BlogStack = () => {
  return (
    <Stack.Navigator initialRouteName="BlogPage" screenOptions={screenOptions}>
      <Stack.Screen name="BlogPage" component={Blog} />
      <Stack.Screen name="ViewBlog" component={ViewBlog} />
    </Stack.Navigator>
  );
};

const AmbulanceStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="AmbulancePage"
      screenOptions={screenOptions}>
      <Stack.Screen name="AmbulancePage" component={Ambulance} />
      <Stack.Screen name="ViewAmbulance" component={ViewAmbulance} />
    </Stack.Navigator>
  );
};

// const ServicesStack = () => {
//   return (
//     <Stack.Navigator
//       initialRouteName="ServicesPage"
//       screenOptions={screenOptions}>
//       <Stack.Screen name="ServicesPage" component={Services} />
//     </Stack.Navigator>
//   );
// };

const tabNavScreenOptions = ({route}: any) => ({
  headerShown: false,
  tabBarIcon: ({focused, color, size}: any) => {
    let iconName;

    if (route.name === 'Home') {
      iconName = 'home';
      return <Icon name={iconName as string} size={size} color={color} />;
    } else if (route.name === 'Services') {
      iconName = 'stethoscope';
    } else if (route.name === 'Ambulance') {
      iconName = 'ambulance';
    } else if (route.name === 'Blog') {
      iconName = 'book-open';
      return <Icon name={iconName as string} size={size} color={color} />;
    }

    // You can return any component that you like here!
    return <FontAwesome5 name={iconName as string} size={size} color={color} />;
  },
  tabBarActiveTintColor: colors.secondaryOrange,
  tabBarInactiveTintColor: 'gray',
});

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator screenOptions={tabNavScreenOptions}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Services" component={Services} />
      <Tab.Screen name="Ambulance" component={AmbulanceStack} />
      <Tab.Screen name="Blog" component={BlogStack} />
    </Tab.Navigator>
  );
}
