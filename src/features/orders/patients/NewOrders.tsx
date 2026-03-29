import { View, Text, SafeAreaView, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { ScrollView } from 'react-native-gesture-handler';
import { PageContainer } from '../../../components/PageContainer';
import { BasicView } from '../../../components/BasicView';
import { colors } from '../../../utils/colors';
import { TouchableOpacity } from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import { RootStateOrAny, useSelector } from 'react-redux';
import { getOrders } from '../OrdersSlice';
import { useAppDispatch } from '../../../app/store';

const NewOrders = ({ navigation }: any) => {
    const dispatch = useAppDispatch();

    const { user, loading: loadingUser } = useSelector((state: RootStateOrAny) => state.user);

    const { orders } = useSelector((state: RootStateOrAny) => state.orders);

    useEffect(() => {
        dispatch(getOrders({ businessId: null, userType: 'user', orderType: 'active', userId: user.id }));
    }, [])

    return (
        <SafeAreaView>
            <ScrollView
                horizontal={false}
                contentInsetAdjustmentBehavior="automatic"
                keyboardShouldPersistTaps={'handled'}>
                <PageContainer>
                    <BasicView>
                        <View style={{
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            marginTop: 50
                        }}>

                            <BasicView>
                                <View style={{
                                    marginTop: 10,
                                }}>
                                    <Text style={styles.textTitle}>Orders</Text>
                                </View>
                                {
                                    orders.map(order => (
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
                                                <View style={styles.badge}><Text style={styles.badgeText}>{order.order_status}</Text></View>
                                            </View>
                                            <Divider />
                                        </TouchableOpacity>
                                    ))
                                }

                            </BasicView>


                        </View>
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
        backgroundColor: colors.successGreen,
        padding: 3,
        borderRadius: 5
    },
    badgeText: {
        color: colors.white
    },
    textTitle: {
        alignSelf: 'center',
        fontSize: 15,
        fontWeight: 'bold'
    },


})

export default NewOrders