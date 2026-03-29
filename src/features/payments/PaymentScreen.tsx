import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ToastAndroid,
} from 'react-native';
import React, {useState} from 'react';
import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import OrderSummary from '../../components/OrderSummary';
import Button from '../../components/Button';
import {colors} from '../../utils/colors';
import {ButtonText} from '../../components/ButtonText';
import Icon from 'react-native-vector-icons/AntDesign';
import {useAppDispatch} from '../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
import {placeOrder} from '../orders/OrdersSlice';
import {clear} from '../cart/cartSlice';

const PaymentScreen = ({route, navigation}: any) => {
  const {data} = route.params;

  const dispatch = useAppDispatch();
  const [message, setMessage] = useState('');

  const {user, loading: loadingUser} = useSelector(
    (state: RootStateOrAny) => state.user,
  );

  const cart = useSelector(state => state.cart);
  const {orders, loading} = useSelector(
    (state: RootStateOrAny) => state.orders,
  );

  const setDisappearMessage = (message: any) => {
    setMessage(message);

    setTimeout(() => {
      setMessage('');
    }, 5000);
  };

  const placeOrderfunc = () => {
    Alert.alert(
      'Confirm order?',
      'If you press confirm button,we will submit your order',
      [
        {
          text: 'Cancel',
          onPress: () => {},
        },
        {
          text: 'Confirm',
          onPress: () => {
            const newData = {
              user_id: user.id,
              orders: cart,
              deliveryAddress: data?.deliveryAddress,
              phoneNumber: data.phoneNumber,
              deliveryMethod: data.deliveryMethod,
              deliveryInstruction: data.deliveryInstruction,
              day: data.day,
            };
            dispatch(placeOrder(newData))
              .unwrap()
              .then(result => {
                // handle result here
                console.log('result');
                console.log(result);

                if (result.status) {
                  dispatch(clear());
                  navigation.popToTop();
                  ToastAndroid.show(
                    'Order created successfuly!',
                    ToastAndroid.SHORT,
                  );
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
          },
        },
      ],
    );
  };

  const getdate = (date: any) => {
    let day = date.getDate();
    let month = date.getMonth();
    let year = date.getFullYear();
    if (day < 10) {
      let day: string = '0' + day;
    }

    if (month < 10) {
      month = `0${month}`;
    }

    return `${day}/${month}/${year}`;
  };

  const getTime = (date: any) => {
    return date.toLocaleTimeString('en-US');
  };

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <PageContainer>
          <BasicView>
            <OrderSummary />
          </BasicView>
          <BasicView>
            <View style={{marginHorizontal: 15}}>
              <Text style={styles.deliverText}>Delivery information</Text>
            </View>
            <View style={styles.deliveryInfo}>
              <Text style={styles.titleText}>Retailer Info</Text>
              <View style={styles.address}>
                <View style={styles.sellerName}>
                  <Text style={{fontSize: 16, fontWeight: 'bold'}}>
                    {data.userName}
                  </Text>
                  <View style={styles.styleCircle}>
                    <Icon name="check" size={22} color={colors.white} />
                  </View>
                </View>
                <View>
                  <Text style={styles.locationText}>Ubungo kinondoni</Text>
                  <Text style={styles.locationText}>
                    Phone: {data.phoneNumber}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.deliveryInfo}>
              <Text style={styles.titleText}>Delivery Address</Text>
              <View style={styles.address}>
                <View style={styles.sellerName}>
                  <Text style={{fontSize: 16, fontWeight: 'bold'}}>
                    {data.deliveryMethod == 'office'
                      ? 'Delivery'
                      : 'Pick up from seller'}
                  </Text>
                  <View style={styles.styleCircle}>
                    <Icon name="check" size={22} color={colors.white} />
                  </View>
                </View>
                <View>
                  <Text style={styles.locationText}>
                    {data.deliveryLocation == 'office'
                      ? data?.deliveryAdress
                      : ''}
                  </Text>
                  <Text style={styles.locationText}>
                    Dar es salaam,Tanzania
                  </Text>
                  <Text style={styles.locationText}>
                    Instructions: {data.deliveryInstruction}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.deliveryInfo}>
              <Text style={styles.titleText}>Delivery Time</Text>
              <View style={styles.address}>
                <View style={styles.sellerName}>
                  <Text style={{fontSize: 17, fontWeight: 'bold'}}>
                    {getdate(data.day)} {getTime(data.day)}
                  </Text>
                  <View style={styles.styleCircle}>
                    <Icon name="check" size={22} color={colors.white} />
                  </View>
                </View>
                <View>
                  <Text style={styles.timeText}>delivery time</Text>
                </View>
                <View>
                  <TouchableOpacity style={styles.btnChange}>
                    <Text style={styles.textChange}>Change</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={{marginVertical: '7%'}}>
              <Button loading={false} onPress={() => placeOrderfunc()}>
                <ButtonText>Place order</ButtonText>
              </Button>
            </View>
          </BasicView>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  paymentMedthod: {
    margin: 15,
  },
  chooseText: {
    fontSize: 17,
    marginBottom: 30,
  },
  deliverText: {
    fontSize: 17,
    marginHorizontal: 5,
    marginBottom: 10,
  },
  deliveryInfo: {
    marginHorizontal: 10,
    backgroundColor: '#fafafa',
  },
  address: {
    margin: 15,
    backgroundColor: colors.white,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 10,
  },
  sellerName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleText: {
    marginHorizontal: 15,
    fontSize: 17,
    marginTop: 5,
  },
  styleCircle: {
    height: 25,
    width: 25,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: colors.successGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    backgroundColor: colors.successGreen,
    shadowColor: '#6bc951',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 10,
  },
  locationText: {
    fontSize: 14,
    marginVertical: 8,
  },
  btnChange: {
    backgroundColor: colors.primaryBlue,
    padding: 5,
    borderRadius: 20,
    marginTop: 15,
    width: '35%',
    alignItems: 'center',
  },
  textChange: {
    color: colors.white,
    fontSize: 14,
  },
  timeText: {
    fontSize: 14,
    marginVertical: 8,
    color: colors.primaryBlue,
  },
});

export default PaymentScreen;
