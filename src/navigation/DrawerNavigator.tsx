import React from 'react';
import {Image} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import BottomTabNavigator from './BottomTabNavigator';
import OrderBottomNavigator from './OrderBottomNavigator';
import CustomDrawerContent from './CustomDrawerContent';

import Consultations from '../features/consultations/Consultations';
import ViewConsultation from '../features/consultations/ViewConsultation';
import AmbulancePage from '../features/ambulance/Ambulance';
import ViewAmbulance from '../features/ambulance/ViewAmbulance';
import AmbulanceRequests from '../features/ambulance-requests/AmbulanceRequests';
import ViewAmbulanceRequest from '../features/ambulance-requests/ViewAmbulanceRequest';
import Search from '../features/services/request/Search';
import Profile from '../features/services/profile/Profile';
import Contact from '../features/contact/Contact';
import PharmInsuarance from '../features/pharmInsuarance/PharmInsuarance';
import Account from '../features/account/Account';

import {globalStyles} from '../style/global';
import PharmShop from '../features/pharmInsuarance/PharmShop';
import CartDetails from '../features/pharmInsuarance/CartDetails';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

/* ---------------- STACK DEFAULT OPTIONS ---------------- */
const stackOptions = {
  headerShown: false,
};

/* ---------------- DRAWER HEADER ---------------- */
const drawerOptions = {
  headerTitle: () => (
    <Image
      source={require('../../assets/images/logo-horiz.png')}
      style={globalStyles.horizontalLogo}
    />
  ),
  headerTitleAlign: 'center' as const,
};

/* ---------------- CONSULTATION STACK ---------------- */
const ConsultationStack = () => {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Consultations" component={Consultations} />
      <Stack.Screen name="ViewConsultation" component={ViewConsultation} />
    </Stack.Navigator>
  );
};

/* ---------------- AMBULANCE STACK ---------------- */
const AmbulanceStack = () => {
  return (
    <Stack.Navigator
      screenOptions={stackOptions}
      initialRouteName="AmbulancePage">
      <Stack.Screen name="AmbulancePage" component={AmbulancePage} />
      <Stack.Screen name="ViewAmbulance" component={ViewAmbulance} />
    </Stack.Navigator>
  );
};

/* ---------------- AMBULANCE REQUEST STACK ---------------- */
const AmbulanceRequestsStack = () => {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="AmbulanceRequests" component={AmbulanceRequests} />
      <Stack.Screen
        name="ViewAmbulanceRequest"
        component={ViewAmbulanceRequest}
      />
    </Stack.Navigator>
  );
};

/* ---------------- SEARCH STACK ---------------- */
const SearchStack = () => {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
};

/* ---------------- PHARM INSURANCE STACK ---------------- */
const PharmInsuaranceStack = () => {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen
        name="PharmInsuarance"
        component={PharmInsuarance}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PharmShop"
        component={PharmShop}
        options={{headerShown: true}}
      />
      <Stack.Screen
        name="CartDetails"
        component={CartDetails}
        options={{headerShown: true}}
      />
    </Stack.Navigator>
  );
};

/* ---------------- DRAWER NAVIGATOR ---------------- */
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Dashboard"
      screenOptions={drawerOptions}
      drawerContent={props => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="Dashboard" component={BottomTabNavigator} />
      <Drawer.Screen name="PatientOrders" component={OrderBottomNavigator} />

      <Drawer.Screen name="ConsultationsStack" component={ConsultationStack} />

      <Drawer.Screen name="AmbulanceStack" component={AmbulanceStack} />

      <Drawer.Screen
        name="AmbulanceRequestsStack"
        component={AmbulanceRequestsStack}
      />

      <Drawer.Screen name="SearchStack" component={SearchStack} />

      <Drawer.Screen name="Contact" component={Contact} />

      <Drawer.Screen
        name="PharmInsuaranceStack"
        component={PharmInsuaranceStack}
      />

      <Drawer.Screen name="Account" component={Account} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
