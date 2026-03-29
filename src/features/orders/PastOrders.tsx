import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler';
import { PageContainer } from '../../components/PageContainer';
import { BasicView } from '../../components/BasicView';
import { colors } from '../../utils/colors';
import { Divider } from 'react-native-paper';
import { globalStyles } from '../../style/global';
import { getOrders, getPastOrders } from './OrdersSlice';
import { useAppDispatch } from '../../app/store';
import { RootStateOrAny, useSelector } from 'react-redux';

const PastOrders = ({ navigation, route }: any) => {


  const dispatch = useAppDispatch();
  const [refreshing, setRefreshing] = useState(false);

  const { loading, pastOrders: orders } = useSelector(
    (state: RootStateOrAny) => state.orders,
  );

  const { user, loading: loadingUser } = useSelector((state: RootStateOrAny) => state.user);

  const callGetPastOrders = React.useCallback(() => {

    dispatch(getPastOrders({ businessId: user.business.id, userType: 'business', orderType: 'past', userId: null }))
      .unwrap()
      .then(result => {
        setRefreshing(false);
      })
  }, []);


  useEffect(() => {
    dispatch(getPastOrders({ businessId: user.business.id, userType: 'business', orderType: 'past', userId: null }));
  }, [])

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={callGetPastOrders} />
        }
      >
        <PageContainer>
          <BasicView>
            <View style={{
              marginTop: 10,
            }}>
              <Text style={globalStyles.mediumHeading}>Past orders</Text>
            </View>
            {
              orders?.map(order => (
                <TouchableOpacity style={styles.listView}
                  key={order.id}
                  onPress={() => navigation.navigate('Order Details', {
                    order: order
                  })}
                >
                  <View style={styles.firstList}>
                    <Text>#{order?.order_id}</Text>
                    <Text>Amount:{order.amount} </Text>
                  </View>
                  <View style={styles.secondList}>
                    <Text>Created at: {order?.order_created}</Text>
                    <View style={styles.badge}><Text style={styles.badgeText}>
                      {order?.order_status}
                    </Text></View>
                  </View>
                  <Divider />
                </TouchableOpacity>
              ))
            }

          </BasicView>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({

  container: {

    margin: 10
  },
  contentContainer: {
    marginHorizontal: 10
  },
  title: {
    alignSelf: 'center',
    fontSize: 15,
    fontWeight: 'bold'
  },
  listView: {
    marginHorizontal: 5,
    marginVertical: 15
  },
  firstList: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  productList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  secondList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5
  },
  badge: {
    backgroundColor: colors.dangerRed,
    padding: 3,
    borderRadius: 5
  },
  badgeText: {
    color: colors.white
  },
  textTitle: {
    alignSelf: 'center',
    margin: 10,
    fontSize: 15,
    fontWeight: 'bold'
  },


})

export default PastOrders