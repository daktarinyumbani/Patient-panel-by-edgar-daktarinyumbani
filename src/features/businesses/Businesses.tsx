import React, { useEffect } from 'react';
import { SafeAreaView, ScrollView, ActivityIndicator } from 'react-native';
import { RootStateOrAny, useSelector } from 'react-redux';
import { useAppDispatch } from '../../app/store';

import { PageContainer } from '../../components/PageContainer';
import { BasicView } from '../../components/BasicView';
import TextView from '../../components/TextView';
import { colors } from '../../utils/colors';

import { globalStyles } from '../../style/global';
import List from '../../components/list/List';
import { getBusinesses } from './businessesSlice';
import ListItem from '../../components/list/ListItem';

function Businesses({ navigation, route }: any) {
  const dispatch = useAppDispatch();

  const { loading, businesses } = useSelector(
    (state: RootStateOrAny) => state.businesses,
  );

  useEffect(() => {
    callGetBusinesses();
  }, []);

  const callGetBusinesses = () => {
    dispatch(getBusinesses());
  };

  const renderListItem = ({ item }: any) => {
    const name = item.name;
    return (
      <ListItem
        onPress={() => navigation.navigate('ViewBusiness', { id: item.id })}
        avatarName={name}
        title={name}
        description={item.bio}
      />
    );
  };
  return (
    <SafeAreaView>
      {/* <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}> */}
      <PageContainer>
        <BasicView style={globalStyles.marginTop30}>
          <TextView type="semiBold" color={colors.primaryBlue} fontSize={20}>
            Pharmacy / Insurance / Dialysis
          </TextView>
        </BasicView>

        {loading && (
          <BasicView style={globalStyles.marginTop30}>
            <ActivityIndicator size={30} color={colors.secondaryOrange} />
          </BasicView>
        )}


        <BasicView>
          {businesses.length > 0 && !loading && (
            <List
              data={businesses}
              renderItem={renderListItem}
              refreshCall={callGetBusinesses}
              refreshing={loading}
            />
          )}
        </BasicView>
      </PageContainer>
      {/* </ScrollView> */}
    </SafeAreaView>
  );
}

export default Businesses;
