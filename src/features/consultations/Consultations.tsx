import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import dayjs from 'dayjs';
import {useSelector} from 'react-redux';
import {useAppDispatch} from '../../app/store';

import {BasicView} from '../../components/BasicView';
import List from '../../components/list/List';
import ListItem from '../../components/list/ListItem';
import {PageContainer} from '../../components/PageContainer';
import TextView from '../../components/TextView';
import {globalStyles} from '../../style/global';
import {colors} from '../../utils/colors';
import {getRequests} from './serviceRequestSlice';

function Consultations({navigation}: any) {
  const dispatch = useAppDispatch();

  const serviceRequestsState = useSelector(
    (state: any) => state.serviceRequests,
  );

  const requests = serviceRequestsState?.requests ?? [];
  const loading = serviceRequestsState?.loadingList ?? false;
  const error = serviceRequestsState?.error ?? null;

  const [handledRequests, setHandledRequests] = useState<any[]>([]);

  useEffect(() => {
    dispatch(getRequests());
  }, [dispatch]);

  useEffect(() => {
    console.log('Redux slice =>', serviceRequestsState);
    console.log('Redux requests =>', requests);
    console.log(
      'Redux statuses =>',
      Array.isArray(requests) ? requests.map((r: any) => r?.status) : requests,
    );

    setHandledRequests(Array.isArray(requests) ? requests : []);
  }, [requests, serviceRequestsState]);

  const renderListItem = ({item}: any) => {
    const name =
      `${item?.service_provider?.user?.first_name ?? ''} ${
        item?.service_provider?.user?.last_name ?? ''
      }`.trim() || 'Unknown Provider';

    const serviceName = item?.service?.name ?? 'Service';

    return (
      <ListItem
        onPress={() => navigation.navigate('ViewConsultation', {id: item.id})}
        avatarName={name}
        title={name}
        description={`${serviceName} on ${dayjs(item?.date).format(
          'dddd, MMMM D, YYYY h:mm A',
        )}`}
      />
    );
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <PageContainer>
        <BasicView style={globalStyles.marginTop10}>
          <TextView type="semiBold" color={colors.primaryBlue} fontSize={23}>
            Requests & Consultations
          </TextView>
        </BasicView>

        {loading && (
          <BasicView style={globalStyles.marginTop30}>
            <ActivityIndicator size={30} color={colors.secondaryOrange} />
          </BasicView>
        )}

        {error && (
          <BasicView style={globalStyles.marginTop20}>
            <TextView align="center" color="red" fontSize={14}>
              {error}
            </TextView>
          </BasicView>
        )}

        <BasicView style={{flex: 1}}>
          {!loading && handledRequests.length === 0 && (
            <TextView align="center" color={colors.alsoGrey} fontSize={14}>
              No consultations found
            </TextView>
          )}

          {handledRequests.length > 0 && (
            <List
              data={handledRequests}
              renderItem={renderListItem}
              refreshing={loading}
              onRefresh={() => dispatch(getRequests())}
            />
          )}
        </BasicView>
      </PageContainer>
    </SafeAreaView>
  );
}

export default Consultations;
