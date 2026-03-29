import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStateOrAny, useSelector} from 'react-redux';
import AuthStack from './AuthNavigator';
import DrawerNavigator from './DrawerNavigator';
import BusinessNavigator from './BusinessNavigator';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const {user, loading} = useSelector((state: RootStateOrAny) => state.user);

  // Optional: you can show a loader while rehydrating
  if (loading) return null;

  // 🔐 SAFE checks with optional chaining
  if (!user?.token) {
    return <AuthStack />;
  }

  if (!user?.business) {
    return <DrawerNavigator />;
  }

  return <BusinessNavigator />;
};

export default Navigation;
