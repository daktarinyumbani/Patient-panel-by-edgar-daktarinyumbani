// PharmInsuarance.tsx
import React, {useEffect, useState, useCallback} from 'react';
import {
  SafeAreaView,
  View,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {BasicView} from '../../components/BasicView';
import {PageContainer} from '../../components/PageContainer';
import TextView from '../../components/TextView';
import {globalStyles} from '../../style/global';
import {colors} from '../../utils/colors';
import PharmModal from './modals/PharmModal';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {useSelector} from 'react-redux';
import {useAppDispatch} from '../../app/store';
import {searchNearby} from './pharmSlice';
import ListItem from '../../components/list/ListItem';

const DEFAULT_LOCATION = {lat: -6.7924, lng: 39.2083}; // fallback coordinates

const categories = [
  {
    key: 1,
    name: 'Pharmacy/Med facilities',
    icon: 'capsules',
    specialties: [
      {id: 1, name: 'Wholesaler', icon: 'clinic-medical'},
      {id: 2, name: 'Retailer', icon: 'capsules'},
    ],
    options: {screen: 'pharmacy'},
  },
  {key: 2, name: 'Insurance', icon: 'home', specialties: []},
  {key: 3, name: 'Dialysis', icon: 'hospital-user', specialties: []},
];

const PharmInsuarance = ({navigation, route}: any) => {
  const dispatch = useAppDispatch();
  const {loading, businesses, error} = useSelector(
    (state: any) => state.pharmInsurance,
  );

  const [isModalVisible, setModalVisible] = useState(false);
  const [specialty, setSpecialty] = useState<any>(null);
  const [specialties, setSpecialties] = useState<any[]>([]);
  const [location, setLocation] = useState<any>(DEFAULT_LOCATION);
  const [results, setResults] = useState<any[]>([]);

  // Update results when businesses change
  useEffect(() => {
    console.log('[PharmInsuarance] Businesses updated:', businesses);
    setResults(businesses || []);
  }, [businesses]);

  // Log error
  useEffect(() => {
    if (error)
      console.warn('[PharmInsuarance] Error fetching businesses:', error);
  }, [error]);

  // Fetch nearby businesses when specialty or location changes
  useEffect(() => {
    if (!specialty?.name) {
      console.log('[PharmInsuarance] Skipping fetch, missing specialty');
      return;
    }

    const lat = location?.lat ?? DEFAULT_LOCATION.lat;
    const lng = location?.lng ?? DEFAULT_LOCATION.lng;

    console.log(
      `[PharmInsuarance] Fetching nearby businesses for type: ${specialty.name}, lat: ${lat}, lng: ${lng}`,
    );

    const timeout = setTimeout(() => {
      dispatch(
        searchNearby({
          latitude: String(lat),
          longitude: String(lng),
          business_type: specialty.name.toLowerCase(),
        }),
      );
    }, 300);

    return () => clearTimeout(timeout);
  }, [specialty, location, dispatch]);

  const toggleModal = useCallback(() => setModalVisible(prev => !prev), []);
  const selectCategory = useCallback(
    (c: any) => {
      console.log('[PharmInsuarance] Selected category:', c);
      if (c.name === 'Pharmacy/Med facilities') {
        setSpecialties(c.specialties);
      } else {
        setSpecialty({name: c.name});
        toggleModal();
      }
    },
    [toggleModal],
  );
  const selectSpecialty = useCallback(
    (s: any) => {
      console.log('[PharmInsuarance] Selected specialty:', s);
      setSpecialty(s);
      toggleModal();
    },
    [toggleModal],
  );
  const selectLocation = useCallback((l: any) => {
    console.log('[PharmInsuarance] Selected location:', l);
    setLocation(l);
  }, []);

  const renderListItem = ({item}: {item: any}) => {
    const navigateTo: Record<string, string> = {
      wholesaler: 'PharmShop',
      retailer: 'PharmShop',
      insurance: 'Insurance',
      dialysis: 'Dialysis',
    };
    const screen = navigateTo[item.business_type?.toLowerCase()] || 'PharmShop';
    return (
      <ListItem
        key={item.id.toString()}
        avatarName={item.name}
        title={item.name}
        onPress={() => navigation.navigate(screen, {shop: item})}
      />
    );
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <PageContainer>
        <BasicView style={globalStyles.marginTop30}>
          <TextView type="semiBold" color={colors.primaryBlue} fontSize={20}>
            Pharmacy / Insurance / Dialysis
          </TextView>

          <BasicView style={globalStyles.marginTop20}>
            <TouchableOpacity
              style={[
                globalStyles.smallTransparentButton,
                {
                  backgroundColor: colors.secondaryOrange,
                  borderRadius: 8,
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  alignItems: 'center',
                },
              ]}
              onPress={toggleModal}>
              <TextView type="semiBold" fontSize={16} color={colors.white}>
                <FontAwesome5 name="filter" color={colors.white} size={16} />{' '}
                Filter Categories
              </TextView>
            </TouchableOpacity>

            {loading && (
              <ActivityIndicator
                size={30}
                color={colors.secondaryOrange}
                style={{marginTop: 30}}
              />
            )}

            {!loading && results.length > 0 ? (
              <FlatList
                data={results}
                renderItem={renderListItem}
                keyExtractor={item => item.id.toString()}
              />
            ) : (
              !loading && (
                <BasicView style={globalStyles.marginTop20}>
                  <TextView
                    type="regular"
                    fontSize={14}
                    color={colors.darkGrey}>
                    No results found
                  </TextView>
                </BasicView>
              )
            )}
          </BasicView>

          <PharmModal
            cancel={toggleModal}
            categories={categories}
            specialties={specialties}
            location={location}
            visible={isModalVisible}
            service={specialty?.name || ''}
            selectSpecialty={selectSpecialty}
            selectCategory={selectCategory}
            selectLocation={selectLocation}
          />
        </BasicView>
      </PageContainer>
    </SafeAreaView>
  );
};

export default PharmInsuarance;
