import * as React from 'react';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {Alert, Image, View} from 'react-native';
import styled from 'styled-components/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Feather';

import {userLogout} from './../features/auth/userSlice';

import {globalStyles} from '../style/global';
import {colors} from '../utils/colors';
import TextView from '../components/TextView';
import {useDispatch, useSelector, RootStateOrAny} from 'react-redux';
import {services} from '../utils/app-services';

const DrawerHeader = styled.View`
  height: 120px;
  align-items: flex-start;
  justify-content: center;
  margin-left: 10px;
  padding-top: 35px;
`;

const DrawerRow = styled.TouchableOpacity`
  flex-direction: row;
  padding-vertical: 2px;
  align-items: center;
`;

const DrawerIconContainer = styled.View`
  padding: 15px;
  padding-right: 20px;
  width: 75px;
`;

const DrawerRowsContainer = styled.View`
  margin-top: 10px;
`;

const CustomDrawerContent = (props: any) => {
  const {user, loading} = useSelector((state: RootStateOrAny) => state.user);

  React.useEffect(() => {}, [user]);

  let drawerItems = [];

  if (user.business == null) {
    drawerItems = [
      {
        name: 'Dashboard',
        icon: 'shield-alt',
        screen: 'Dashboard',
        options: {
          screen: 'Dashboard',
        },
      },
      {
        name: 'Home Visit',
        icon: 'home',
        screen: 'SearchStack',
        options: {
          screen: 'Search',
          params: {
            currentService: services[0],
          },
        },
      },
      {
        name: 'Hospital Appointments',
        icon: 'hospital-user',
        screen: 'SearchStack',
        options: {
          screen: 'Search',
          params: {
            currentService: services[1],
          },
        },
      },
      {
        name: 'Orders',
        icon: 'dolly',
        screen: 'PatientOrders',
        options: {},
      },
      {
        name: 'Family Dr. / Abroad Hospitals',
        icon: 'user-md',
        screen: 'SearchStack',
        options: {
          screen: 'Search',
          params: {
            currentService: services[2],
          },
        },
      },
      {
        name: 'Ambulance',
        icon: 'ambulance',
        screen: 'AmbulanceStack', // <-- must match Drawer.Screen name
        options: {screen: 'AmbulancePage'}, // <-- name inside the stack
      },
      {
        name: 'Requests & Consultations',
        icon: 'stethoscope',
        screen: 'ConsultationsStack',
        options: {},
      },
      {
        name: 'Ambulance Requests',
        icon: 'ambulance',
        screen: 'AmbulanceRequestsStack',
        options: {
          screen: 'AmbulanceRequests',
        },
      },

      {
        name: 'Pharm/Insurance',
        icon: 'capsules',
        screen: 'PharmInsuaranceStack',
        options: {
          params: {
            currentService: services[5],
          },
        },
      },
      // {
      //   name: 'Blog',
      //   icon: 'newspaper',
      //   screen: 'Blog',
      //   options: {},
      // },
      {
        name: 'Account',
        icon: 'user-circle',
        screen: 'Account',
        options: {},
      },

      {
        name: 'Contact Us',
        icon: 'phone',
        screen: 'Contact',
        options: {},
      },
    ];
  } else {
    drawerItems = [
      {
        name: 'Dashboard',
        icon: 'shield-alt',
        screen: 'Dashboard',
        options: {
          screen: 'Dashboard',
        },
      },
      {
        name: 'Profile',
        icon: 'user-circle',
        screen: 'Profile',
        options: {
          screen: 'Profile',
        },
      },
    ];
  }
  const dispatch = useDispatch();

  const confirmLogout = () =>
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Logout'),
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          dispatch(userLogout());
        },
      },
    ]);

  return (
    <DrawerContentScrollView {...props}>
      <DrawerHeader>
        <Image
          source={require('./../../assets/images/logo-horiz.png')}
          style={{
            width: '90%',
            height: 82,
          }}
        />

        <View style={globalStyles.marginTop20}>
          <TextView
            fontSize={11}
            color={colors.primaryBlue}
            type="regular"
            align="left">
            Kiula Version
          </TextView>
        </View>
      </DrawerHeader>

      <DrawerRowsContainer>
        {drawerItems.map((item, index) => {
          return (
            <DrawerRow
              key={index}
              onPress={() => {
                props.navigation.navigate(item.screen, item.options);
              }}>
              <DrawerIconContainer>
                <FontAwesome5
                  name={item.icon}
                  color={colors.alsoGrey}
                  size={25}
                />
              </DrawerIconContainer>
              <TextView
                fontSize={14}
                color={colors.alsoGrey}
                type="regular"
                align="center">
                {item.name}
              </TextView>
            </DrawerRow>
          );
        })}

        <DrawerRow
          onPress={() => {
            confirmLogout();
          }}>
          <DrawerIconContainer>
            <FontAwesome5
              name="sign-out-alt"
              color={colors.alsoGrey}
              size={25}
            />
          </DrawerIconContainer>
          <TextView
            fontSize={14}
            color={colors.alsoGrey}
            type="regular"
            align="center">
            Logout
          </TextView>
        </DrawerRow>
      </DrawerRowsContainer>
    </DrawerContentScrollView>
  );
};

export default CustomDrawerContent;
