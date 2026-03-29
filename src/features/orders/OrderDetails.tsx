import { View, Text, SafeAreaView, StyleSheet, ToastAndroid, Linking } from 'react-native'
import React, { useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { PageContainer } from '../../components/PageContainer'
import { colors } from '../../utils/colors'
import { Divider } from 'react-native-paper'
import { TouchableOpacity } from '@gorhom/bottom-sheet'
import { RootStateOrAny, useSelector } from 'react-redux'
import { useAppDispatch } from '../../app/store'
import { orderAction, postRating } from './OrdersSlice'
import { formatNumber } from '../../utils/utilts'
import { BasicView } from '../../components/BasicView'
import Button from '../../components/Button'
import { ButtonText } from '../../components/ButtonText'
import RatingModal from '../consultations/modals/RatingModal'
import styled from 'styled-components/native';
import TextView from '../../components/TextView'
import RatingStars from '../../components/RatinsStars'
import { getRequest } from '../consultations/serviceRequestSlice'

const OrderDetails = ({ navigation, route }: any) => {
    const Border = styled.View`
  border-bottom-width: 1px;
  border-bottom-color: ${colors.alsoLightGrey};
`;

    const SimpleCard = styled.View`
  border-width: 1px;
  border-color: ${colors.justGrey};
  padding: 10px;
  border-radius: 12px;
  margin-top: 10px;
`;

    const [message, setMessage] = useState('');
    const [isModalVisible, setModalVisible] = useState(false);


    const dispatch = useAppDispatch();

    const { order } = route.params;

    const { user, loading: loadingUser } = useSelector((state: RootStateOrAny) => state.user);

    const { loading, request } = useSelector(
        (state: RootStateOrAny) => state.serviceRequests,
    );


    const postReview = ({ comment, rating }: any) => {
        toggleModal();
        dispatch(postRating({ comment, rating, order_id: order.order_id }))
            .unwrap()
            .then(result => {
                // handle result here
                console.log('result');
                console.log(result);

                if (result.status) {
                    ToastAndroid.show("Review successfuly recived!", ToastAndroid.SHORT);
                    //  dispatch(getRequest(order.order_id));
                } else {
                    console.log('dont do anything');
                }
            })
            .catch(rejectedValueOrSerializedError => {
                // handle error here
                console.log('error');
                console.log(rejectedValueOrSerializedError);
            });
    };



    const setDisappearMessage = (message: any) => {
        setMessage(message);

        setTimeout(() => {
            setMessage('');
        }, 5000);
    };

    const actionOrder = (orderId: any, action: any) => {
        const data = {
            action_type: action,
            order_id: orderId
        }
        dispatch(orderAction(data))
            .unwrap()
            .then(result => {
                // handle result here
                console.log('result');
                console.log(result);

                if (result.status) {
                    ToastAndroid.show("Order updated successfuly!", ToastAndroid.SHORT);

                    navigation.navigate('ordersScreen', {
                        screen: 'ordersScreen',
                    });
                } else {
                    setDisappearMessage(
                        'Unable to process request. Please try again later.',
                    );
                    console.log('dont navigate');
                }
            })
            .catch(rejectedValueOrSerializedError => {
                // handle error here
                console.log('error');
                console.log(rejectedValueOrSerializedError);
            });
    }


    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };


    return (
        <SafeAreaView>
            <ScrollView
                horizontal={false}
                contentInsetAdjustmentBehavior="automatic"
                keyboardShouldPersistTaps={'handled'}>
                <PageContainer>
                    <View style={styles.orderInfo}>

                        <Text style={styles.orderNo}>Order #: {order?.order_id}({order?.order_status})</Text>
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginBottom: 15,
                        }}>
                            <View>
                                <Text>Customer:</Text>

                                <Text>{order.user}</Text>

                            </View>
                            <View>
                                <Text>Number:</Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        Linking.openURL(`tel:${order?.phone}`)
                                    }}
                                >
                                    <Text style={{ color: colors.primaryBlue }}>{order.phone}</Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginBottom: 15,
                        }}>
                            <View>
                                <Text>Instructions:</Text>
                                <Text>{order.instruction}</Text>
                            </View>

                        </View>
                        <Divider />

                        {order.items.map(item => (

                            <View style={styles.content_items} key={item.order_id} >
                                {console.log('order', order)}
                                <Text style={styles.itemText}>{item.name}l(x {item.qty})</Text>
                                <Text style={styles.priceText}>Tsh {formatNumber(item.price * item.qty)}</Text>
                            </View>
                        ))}

                        <View style={styles.charges}>
                            <Text style={styles.subTotalText}>Delivery</Text>
                            <Text style={styles.subTotalPrice}>Tsh 00.00</Text>
                        </View>
                        <Divider style={{ marginTop: 10 }} />
                        <View style={styles.total}>
                            <Text style={styles.totalText}>Total</Text>
                            <Text style={styles.totalPrice}>Tsh {order.amount}</Text>
                        </View>
                        {user?.business !== null && order?.order_status == 'New order' ? (<View style={styles.btns}>
                            <TouchableOpacity
                                style={[styles.btn, { backgroundColor: colors.successGreen }]}
                                onPress={() => actionOrder(order.id, 'accept')}
                            >
                                <Text style={styles.text}>Accept</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.btn, { backgroundColor: colors.dangerRed }]}
                                onPress={() => actionOrder(order.id, 'reject')}
                            >
                                <Text style={styles.text}>Decline</Text>
                            </TouchableOpacity>
                        </View>) : (<View />)

                        }

                        <Border />
                        {user?.business == null && order?.order_status == 'New order' ? (
                            <BasicView>
                                <Button
                                    onPress={() => toggleModal()}
                                    backgroundColor={colors.darkGrey}
                                    height={55}
                                    elevation={4}>
                                    <ButtonText>Rate Service</ButtonText>
                                </Button>
                            </BasicView>
                        ) : (<View />)}

                        {/* <BasicView style={{ marginTop: 15, marginBottom: 25 }}>
                            <TextView
                                fontSize={26}
                                color={colors.darkGrey}
                                type="tabHeading">
                                Review
                            </TextView>
                            <SimpleCard>
                                <View
                                    style={{
                                        flex: 1,
                                        paddingVertical: 5,
                                        paddingHorizontal: 8,
                                        paddingLeft: 15,
                                    }}>
                                    <View style={{ marginVertical: 10 }}>
                                        <RatingStars rating={request.review.rating} />
                                    </View>
                

                                    <TextView
                                        color={colors.darkGrey}
                                        type="light"
                                        fontSize={20}>
                                        {request.review.comment}
                                    </TextView>
                                </View>
                            </SimpleCard>
                        </BasicView> */}

                    </View>
                </PageContainer>
            </ScrollView>
            <RatingModal
                cancel={toggleModal}
                confirm={postReview}
                visible={isModalVisible}
            />
        </SafeAreaView >

    )
}

const styles = StyleSheet.create({

    btns: {
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    text: {
        color: colors.white
    },
    btn: {
        padding: 8,
        borderRadius: 5
    },
    orderInfo: {
        marginVertical: 25,
        padding: 20,
        backgroundColor: colors.white,

        marginHorizontal: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },

    content_items: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10
    },
    subTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10
    },
    charges: {
        flexDirection: 'row',
        justifyContent: 'space-between',

    },
    total: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10
    },
    itemText: {
        color: colors.black,
        fontSize: 14,
        fontWeight: 'bold',
        width: 100
    },
    priceText: {
        fontSize: 14,
        color: '#8a8a8a'
    },
    subTotalText: {
        fontSize: 14,
        width: 100,
        color: '#8a8a8a'
    },
    subTotalPrice: {
        color: '#545353',
        fontSize: 13
    },
    totalText: {
        fontSize: 17,
        color: colors.secondaryOrange,
        fontWeight: 'bold',
    },
    totalPrice: {
        fontWeight: 'bold',
        fontSize: 16,
        color: colors.primaryBlue,
        padding: 3

    },
    orderNo: {
        fontSize: 15,
        alignSelf: 'center',
        marginBottom: 15
    }
})

export default OrderDetails