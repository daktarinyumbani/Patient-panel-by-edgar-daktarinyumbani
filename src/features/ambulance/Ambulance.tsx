import React, {useEffect, useState, useCallback} from 'react';
import {SafeAreaView, View} from 'react-native';
import {ActivityIndicator, RadioButton} from 'react-native-paper';
import {useSelector} from 'react-redux';

import {useAppDispatch} from '../../app/store';
import {searchAmbulanceNearby} from './ambulanceSlice';

import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import TextView from '../../components/TextView';
import GooglePlacesInput from '../../components/GooglePlacesInput';
import {RowView} from '../../components/Views';
import {RadioButtonItem} from '../../components/RadioButtonItem';
import List from '../../components/list/List';
import ListItem from '../../components/list/ListItem';

import {colors} from '../../utils/colors';
import {globalStyles} from '../../style/global';

interface Location {
  lat: number;
  lng: number;
}

export default function Ambulance({navigation}: any) {
  const dispatch = useAppDispatch();

  const {ambulances, loading} = useSelector((state: any) => state.ambulance);

  const [type, setType] = useState<string>('');
  const [location, setLocation] = useState<Location | null>(null);

  /* ---------------- SEARCH EFFECT ---------------- */
  useEffect(() => {
    if (!type || !location) return;

    dispatch(
      searchAmbulanceNearby({
        latitude: location.lat,
        longitude: location.lng,
        type,
      }),
    );
  }, [type, location, dispatch]);

  /* ---------------- LOCATION SELECT ---------------- */
  const selectLocation = useCallback((loc: Location) => {
    setLocation(loc);
  }, []);

  /* ---------------- NAVIGATE TO DETAILS ---------------- */
  const renderListItem = useCallback(
    ({item}: any) => {
      const name = item.company_name ?? 'Unknown';

      return (
        <ListItem
          avatarName={name}
          title={name}
          description={item.bio ?? ''}
          onPress={() =>
            navigation.navigate('AmbulanceStack', {
              screen: 'ViewAmbulance',
              params: {id: item.id},
            })
          }
        />
      );
    },
    [navigation],
  );

  /* ---------------- HEADER COMPONENT ---------------- */
  const ListHeader = () => (
    <>
      {/* HEADER */}
      <BasicView style={globalStyles.marginTop30}>
        <TextView type="semiBold" color={colors.primaryBlue} fontSize={30}>
          Ambulance
        </TextView>
      </BasicView>

      {/* TYPE SELECT */}
      <BasicView style={globalStyles.marginTop20}>
        <RowView>
          <RadioButtonItem>
            <RadioButton.Item
              label="Vehicle"
              value="car"
              color={colors.secondaryOrange}
              position="leading"
              status={type === 'car' ? 'checked' : 'unchecked'}
              onPress={() => setType('car')}
            />
          </RadioButtonItem>

          <RadioButtonItem>
            <RadioButton.Item
              label="Air Ambulance"
              value="air"
              color={colors.secondaryOrange}
              position="leading"
              status={type === 'air' ? 'checked' : 'unchecked'}
              onPress={() => setType('air')}
            />
          </RadioButtonItem>
        </RowView>
      </BasicView>

      {/* LOCATION INPUT */}
      <BasicView style={globalStyles.marginTop20}>
        <GooglePlacesInput
          placeholder="What's your location?"
          setLocation={selectLocation}
        />
      </BasicView>

      {/* LOADING */}
      {loading && (
        <BasicView style={globalStyles.marginTop30}>
          <ActivityIndicator size={30} color={colors.secondaryOrange} />
        </BasicView>
      )}

      {/* EMPTY STATE */}
      {!loading && ambulances.length === 0 && (
        <BasicView style={globalStyles.marginTop20}>
          <TextView align="center" fontSize={12} color={colors.darkGrey}>
            Couldn't find an ambulance in the selected area
          </TextView>
        </BasicView>
      )}

      {!loading && ambulances.length > 0 && (
        <View style={globalStyles.marginTop10}>
          <TextView fontSize={13} color={colors.darkGrey}>
            Showing results for{' '}
            <TextView
              type="semiBold"
              fontSize={13}
              color={colors.secondaryOrange}>
              ambulances
            </TextView>{' '}
            around{' '}
            <TextView
              type="semiBold"
              fontSize={13}
              color={colors.secondaryOrange}>
              your area
            </TextView>
          </TextView>
        </View>
      )}
    </>
  );

  return (
    <SafeAreaView style={{flex: 1}}>
      <PageContainer style={{flex: 1}}>
        <List
          data={ambulances}
          renderItem={renderListItem}
          ListHeaderComponent={ListHeader}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{paddingBottom: 40}}
        />
      </PageContainer>
    </SafeAreaView>
  );
}
