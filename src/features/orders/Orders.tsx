import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PageContainer } from '../../components/PageContainer'
import { BasicView } from '../../components/BasicView'
import Databoard from '../../components/Databoard'
import { colors } from '../../utils/colors'
import {
    BottomSheetModal,
    BottomSheetModalProvider,
    BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper'
import { useAppDispatch } from '../../app/store'
import { RootStateOrAny, useSelector } from 'react-redux'
import { getNewOrders, getOrders, getPastOrders } from './OrdersSlice'


const Orders = ({ navigation }: any) => {

    const dispatch = useAppDispatch();
    const [refreshing, setRefreshing] = useState(false);

    const { loading: ordersLoading, newOrders, orders, pastOrders } = useSelector(
        (state: RootStateOrAny) => state.orders,
    );


    const { user, loading: loadingUser } = useSelector((state: RootStateOrAny) => state.user);

    useEffect(() => {
        dispatch(getNewOrders({ businessId: user.business.id, userType: 'business', orderType: 'new', userId: null }));
    }, []);

    useEffect(() => {
        dispatch(getPastOrders({ businessId: user.business.id, userType: 'business', orderType: 'past', userId: null }));
    }, []);

    useEffect(() => {
        dispatch(getOrders({ businessId: user.business.id, userType: 'business', orderType: 'active', userId: null }));
    }, [])


    const callGetOrders = React.useCallback(() => {

        setRefreshing(true);
        dispatch(getNewOrders({ businessId: user.business.id, userType: 'business', orderType: 'new', userId: null }));
        dispatch(getPastOrders({ businessId: user.business.id, userType: 'business', orderType: 'past', userId: null }));
        dispatch(getOrders({ businessId: user.business.id, userType: 'business', orderType: 'active', userId: null }))
            .unwrap()
            .then(result => {
                setRefreshing(false);
            })
    }, []);

    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const [sheetTitle, setSheetTitle] = useState('');

    // variables
    const snapPoints = useMemo(() => ['25%', '70%'], []);

    // callbacks
    const handlePresentModalPress = (title: any) => useCallback(() => {
        setSheetTitle(title)
        bottomSheetModalRef.current?.present();
    }, []);
    const handleSheetChanges = useCallback((index: number) => {
        console.log('handleSheetChanges', index);
    }, [])


    return (
        <>
            <SafeAreaView>
                <ScrollView
                    horizontal={false}
                    contentInsetAdjustmentBehavior="automatic"
                    keyboardShouldPersistTaps={'handled'}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={callGetOrders} />
                    }
                >
                    <PageContainer>
                        <BasicView>
                            <View style={{
                                flexDirection: 'row',
                                flexWrap: 'wrap',
                                marginTop: 50
                            }}>

                                <Databoard
                                    mainTitle='New orders'
                                    number={newOrders?.length}
                                    onPress={handlePresentModalPress('New orders')}
                                    color={colors.primaryBlue}
                                />
                                <Databoard
                                    mainTitle='Past orders'
                                    number={pastOrders?.length}
                                    onPress={() => navigation.navigate('Past orders', {
                                        orders: pastOrders
                                    })}
                                    color={colors.secondaryOrange}
                                />

                            </View>
                        </BasicView>
                        <BasicView>
                            <View style={{
                                marginTop: 10,
                            }}>
                                <Text style={styles.textTitle}>orders ({orders?.length})</Text>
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
                                            <View style={styles.badge}><Text style={styles.badgeText}>{order?.order_status}</Text></View>
                                        </View>
                                        <Divider />
                                    </TouchableOpacity>
                                ))
                            }

                        </BasicView>

                    </PageContainer>
                </ScrollView>
            </SafeAreaView>
            <BottomSheetModalProvider>
                <View style={styles.container}>
                    <BottomSheetModal
                        ref={bottomSheetModalRef}
                        index={1}
                        snapPoints={snapPoints}
                        onChange={handleSheetChanges}
                    >
                        <BottomSheetScrollView
                            contentContainerStyle={styles.contentContainer}
                        >
                            <Text style={styles.title}>{sheetTitle}</Text>
                            <>
                                {
                                    newOrders?.map(order => (
                                        <TouchableOpacity style={styles.listView}
                                            onPress={() => {
                                                navigation.navigate('Order Details', {
                                                    order: order
                                                })
                                            }}

                                        >
                                            <View style={styles.firstList}>
                                                <Text>#{order?.order_id}</Text>
                                                <Text>Amount:{order?.amount} </Text>
                                            </View>
                                            <View style={styles.secondList}>
                                                <Text>Created at: {order?.order_created}</Text>
                                                <View style={styles.badge}><Text style={styles.badgeText}>{order?.order_statuses[order?.order_statuses?.length - 1].status}</Text></View>
                                            </View>
                                            <Divider />
                                        </TouchableOpacity>
                                    ))
                                }

                            </>

                        </BottomSheetScrollView>
                    </BottomSheetModal>
                </View>
            </BottomSheetModalProvider>
        </>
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
        backgroundColor: colors.successGreen,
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

export default Orders