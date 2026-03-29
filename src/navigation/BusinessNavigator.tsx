import { View, Text, Image } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import { globalStyles } from '../style/global';
import BusinessBottomNavigator from './BusinessBottomNavigator';
import CustomDrawerContent from './CustomDrawerContent';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from '../features/profile/Profile';
import EditProfile from '../features/profile/EditProfile';

const BusinessDrawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const screenOptions = {
    headerShown: false,
};


const ProfileStack = () => {
    return (
        <Stack.Navigator initialRouteName="ProfileScreen" screenOptions={screenOptions}>
            <Stack.Screen name="ProfileScreen" component={Profile} />
            <Stack.Screen name="EditProfile" component={EditProfile} />
        </Stack.Navigator>
    );
};

const drawerNavOptions: any = {
    headerTitle: () => (
        <Image
            source={require('./../../assets/images/logo-horiz.png')}
            style={globalStyles.horizontalLogo}
        />
    ),
    headerTitleAlign: 'center',
};

const BusinessNavigator = () => {

    return (
        <BusinessDrawer.Navigator
            initialRouteName="Dashboard"
            screenOptions={drawerNavOptions}
            drawerContent={props => <CustomDrawerContent {...props} />}>

            <BusinessDrawer.Screen name="Dashboard" component={BusinessBottomNavigator} />
            <BusinessDrawer.Screen name="Profile" component={ProfileStack} />
        </BusinessDrawer.Navigator>
    )
}

export default BusinessNavigator