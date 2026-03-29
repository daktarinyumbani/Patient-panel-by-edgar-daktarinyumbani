import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {RootStateOrAny, useSelector} from 'react-redux';
import BussinessCharts from '../features/charts/Bussiness';

import Orders from '../features/orders/Orders';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Products from '../features/products/Products';
import Icon from 'react-native-vector-icons/Feather';
import {colors} from '../utils/colors';
import AddProduct from '../features/products/AddProduct';
import PastOrders from '../features/orders/PastOrders';
import OrderDetails from '../features/orders/OrderDetails';
import ProductDetails from '../features/products/ProductDetails';
import ProductStockDetails from '../features/products/ProductStockDetails';

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import NewApplication from '../features/pharmInsuarance/providerInsurance/NewApplication';
import Verification from '../features/pharmInsuarance/providerInsurance/Verification';
import ApproveInsurance from '../features/pharmInsuarance/providerInsurance/ApproveInsurance';

const BusinessTab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const TopTab = createMaterialTopTabNavigator();

const screenOptions = {
  headerShown: false,
};

const BussinessChartsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ChartsScreen"
      screenOptions={screenOptions}>
      <Stack.Screen name="ChartsScreen" component={BussinessCharts} />
    </Stack.Navigator>
  );
};

const ProductsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ProductsScreen"
      screenOptions={screenOptions}>
      <Stack.Screen name="ProductsScreen" component={Products} />
      <Stack.Screen name="Add product" component={AddProduct} />
      <Stack.Screen name="Product stocks" component={ProductStockDetails} />
    </Stack.Navigator>
  );
};
const OrdersStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ordersScreen"
      screenOptions={screenOptions}>
      <Stack.Screen name="ordersScreen" component={Orders} />
      <Stack.Screen name="Past orders" component={PastOrders} />
      <Stack.Screen name="Order Details" component={OrderDetails} />
    </Stack.Navigator>
  );
};

const NewStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="New Application"
      screenOptions={screenOptions}>
      <Stack.Screen name="New Application" component={NewApplication} />
    </Stack.Navigator>
  );
};

const VerificationStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Verifications"
      screenOptions={screenOptions}>
      <Stack.Screen name="Verifications" component={Verification} />
    </Stack.Navigator>
  );
};

const PastMembershipStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ApproveInsurance"
      screenOptions={screenOptions}>
      <Stack.Screen name="ApproveInsurance" component={ApproveInsurance} />
    </Stack.Navigator>
  );
};

// membership screen stack

const InsuranceServiceStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="MembershipScreen"
      screenOptions={screenOptions}>
      <Stack.Screen name="MembershipScreen" component={Orders} />
      <Stack.Screen name="Past" component={PastOrders} />
      <Stack.Screen name="Membership Details" component={OrderDetails} />
    </Stack.Navigator>
  );
};

const MembershipNavigator = () => {
  return (
    <TopTab.Navigator>
      <TopTab.Screen name="Packages" component={NewStack} />
      <TopTab.Screen name="New Application" component={VerificationStack} />
      <TopTab.Screen name="Approve Service" component={PastMembershipStack} />
    </TopTab.Navigator>
  );
};

const tabNavScreenOptions = ({route}: any) => ({
  headerShown: false,
  tabBarIcon: ({focused, color, size}: any) => {
    let iconName;

    if (route.name === 'Charts') {
      iconName = 'bar-chart';
    } else if (route.name === 'Products') {
      iconName = 'package';
    } else if (route.name === 'Orders') {
      iconName = 'truck';
    } else if (route.name === 'Membership') {
      iconName = 'package';
    } else if (route.name === 'Service requests') {
      iconName = 'truck';
    } else if (route.name === 'Payments') {
      iconName = 'layout';
    } else if (route.name === 'Requets') {
      iconName = 'requets';
    }

    // You can return any component that you like here!
    return <Icon name={iconName as string} size={size} color={color} />;
  },
  tabBarActiveTintColor: colors.secondaryOrange,
  tabBarInactiveTintColor: 'gray',
});

const BusinessBottomNavigator = () => {
  const {user, loading} = useSelector((state: RootStateOrAny) => state.user);

  useEffect(() => {}, [user]);

  return (
    <BusinessTab.Navigator screenOptions={tabNavScreenOptions}>
      {user?.business?.business_type == 'retailer' ||
      user.business.business_type == 'wholesaler' ? (
        <>
          <BusinessTab.Screen name="Charts" component={BussinessChartsStack} />
          <BusinessTab.Screen name="Products" component={ProductsStack} />
          <BusinessTab.Screen name="Orders" component={OrdersStack} />
        </>
      ) : user?.business?.business_type == 'insuarance' ? (
        <>
          <BusinessTab.Screen
            name="Membership"
            component={MembershipNavigator}
          />
          <BusinessTab.Screen
            name="Service requests"
            component={InsuranceServiceStack}
          />
          <BusinessTab.Screen
            name="Payments"
            component={BussinessChartsStack}
          />
        </>
      ) : (
        <>
          <BusinessTab.Screen
            name="Requests"
            component={BussinessChartsStack}
          />
        </>
      )}
    </BusinessTab.Navigator>
  );
};

export default BusinessBottomNavigator;
