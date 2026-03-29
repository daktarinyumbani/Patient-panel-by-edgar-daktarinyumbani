import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import {RootStateOrAny, useSelector} from 'react-redux';
import {useAppDispatch} from '../../../app/store';

import {BasicView} from '../../../components/BasicView';
import {PageContainer} from '../../../components/PageContainer';
import TextView from '../../../components/TextView';

import {globalStyles} from '../../../style/global';
import {colors} from '../../../utils/colors';
import FilterModal from './modals/FilterModal';
import List from '../../../components/list/List';
import ListItem from '../../../components/list/ListItem';
import {getCategories, searchNearby} from '../servicesSlice';

function Search({navigation, route}: any) {
  const dispatch = useAppDispatch();

  const {currentService} = route.params;

  const {loading, categories, providers} = useSelector(
    (state: RootStateOrAny) => state.services,
  );

  useEffect(() => {
    dispatch(getCategories());
  }, []);

  const [isModalVisible, setModalVisible] = useState(false);
  const [specialty, setSpecialty] = useState({} as any);
  const [specialties, setSpecialties] = useState([]);
  const [service, setService] = useState({} as any);
  const [location, setLocation] = useState({} as any);

  const [results, setResults] = useState([]);

  useEffect(() => {
    toggleModal();
  }, []);

  useEffect(() => {
    setResults(providers);
  }, [providers]);

  useEffect(() => {
    if (currentService) {
      setService(currentService);
    }
  }, [currentService]);

  useEffect(() => {
    if (specialty && location?.lat && location?.lng && service?.key) {
      console.log('daramatic');
      dispatch(
        searchNearby({
          latitude: location.lat,
          longitude: location.lng,
          service: service.key,
          specialty: specialty.id,
        }),
      );
    }
  }, [specialty, location, service]);

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const selectService = (serviceSelected: any) => {
    console.log('Service selected ::');
    console.log(serviceSelected);
    setService(serviceSelected);
  };

  const selectCategory = (categorySelected: any) => {
    console.log('Category selected ::');
    console.log(categorySelected);
    setSpecialties(categorySelected?.specialties);
    console.log('switched specialties');
  };

  const selectSpecialty = (specialtySelected: any) => {
    console.log('Specialty selected ::');
    console.log(specialtySelected);
    setSpecialty(specialtySelected);
    toggleModal();
  };

  const selectLocation = (locationSelected: any) => {
    console.log('Location selected ::');
    console.log(locationSelected);
    setLocation(locationSelected);
  };

  const renderListItem = ({item}: any) => {
    const name = `${item.user.first_name} ${item.user.last_name}`;
    return (
      <ListItem
        onPress={() =>
          navigation.navigate('Profile', {id: item.id, service: service})
        }
        avatarName={name}
        title={name}
        description={item.bio}
      />
    );
  };

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <PageContainer>
          <BasicView style={globalStyles.marginTop20}>
            <TextView type="semiBold" color={colors.primaryBlue} fontSize={30}>
              Find a doctor
            </TextView>
          </BasicView>

          <BasicView>
            <View>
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
                onPress={() => toggleModal()}>
                <TextView type="semiBold" fontSize={16} color={colors.white}>
                  <FontAwesome5 name="filter" color={colors.white} size={16} />
                  {'  '}Filter Doctors
                </TextView>
              </TouchableOpacity>
            </View>

            {results.length > 0 && (
              <View style={globalStyles.marginTop10}>
                <TextView type="regular" fontSize={13} color={colors.darkGrey}>
                  Showing results for{' '}
                  <TextView
                    type="semiBold"
                    fontSize={13}
                    color={colors.secondaryOrange}>
                    {service?.name as any}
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
          </BasicView>

          {loading && (
            <BasicView style={globalStyles.marginTop30}>
              <ActivityIndicator size={30} color={colors.secondaryOrange} />
            </BasicView>
          )}

          <BasicView>
            {results.length > 0 && (
              <List data={results} renderItem={renderListItem} />
            )}
          </BasicView>
        </PageContainer>
      </ScrollView>

      <FilterModal
        cancel={toggleModal}
        categories={categories}
        specialties={specialties}
        location={location}
        visible={isModalVisible}
        service={
          service && // 👈 null and undefined check
          Object.keys(service).length === 0 &&
          Object.getPrototypeOf(service) === Object.prototype
            ? service
            : service.key
        }
        selectSpecialty={selectSpecialty}
        selectCategory={selectCategory}
        selectService={selectService}
        selectLocation={selectLocation}
      />
    </SafeAreaView>
  );
}

export default Search;
