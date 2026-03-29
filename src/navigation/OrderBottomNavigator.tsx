import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../utils/colors';
import NewOrders from '../features/orders/patients/NewOrders';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OrderDetails from '../features/orders/OrderDetails';
import PastOrders from '../features/orders/patients/PastOrders';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const screenOptions = {
    headerShown: false,
};

const tabNavScreenOptions = ({ route }: any) => ({
    headerShown: false,
    tabBarIcon: ({ focused, color, size }: any) => {

        let iconName;

        if (route.name === 'New orders') {
            iconName = 'basket-outline';

        } else if (route.name === 'Past orders') {
            iconName = 'basket-sharp';
        }
        return <Icon name={iconName as string} size={size} color={color} />;
    },
    tabBarActiveTintColor: colors.secondaryOrange,
    tabBarInactiveTintColor: 'gray',
});



const NewOrderStack = () => {
    return (
        <Stack.Navigator initialRouteName="NewOrders" screenOptions={screenOptions}>
            <Stack.Screen name="NewOrders" component={NewOrders} />
            <Stack.Screen name='Order Details' component={OrderDetails} />
        </Stack.Navigator>
    );
};

const PastOrderStack = () => {
    return (
        <Stack.Navigator initialRouteName="PastOrders" screenOptions={screenOptions}>
            <Stack.Screen name="PastOrders" component={PastOrders} />
            <Stack.Screen name='Order Details' component={OrderDetails} />
        </Stack.Navigator>
    );
};


const OrderBottomNavigator = () => {
    return (

        <Tab.Navigator screenOptions={tabNavScreenOptions}>
            <Tab.Screen name="New orders" component={NewOrderStack} />
            <Tab.Screen name="Past orders" component={PastOrderStack} />
        </Tab.Navigator>
    )
}

export default OrderBottomNavigator