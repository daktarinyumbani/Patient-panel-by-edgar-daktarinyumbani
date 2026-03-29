import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {PageContainer} from '../../components/PageContainer';
import {colors} from '../../utils/colors';
import Button from '../../components/Button';
import {Divider} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {formatNumber} from '../../utils/utilts';
import {ButtonText} from '../../components/ButtonText';
import {useDispatch, useSelector} from 'react-redux';
import {
  increment,
  decrement,
  clear,
  removeItem,
  addToCart,
} from '../cart/cartSlice';
import {useAppDispatch} from '../../app/store';
import {cartTotalPriceSelector, cartTotalSelector} from '../cart/cartSelectors';

const CartDetails = ({navigation}: any) => {
  const dispatch = useAppDispatch();

  const total = useSelector(cartTotalSelector);
  const cart = useSelector((state: any) => state.cart);
  const totalPrice = useSelector(cartTotalPriceSelector);

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <PageContainer>
          <View style={styles.carts}>
            {cart.length > 0 ? (
              cart.map((item: any) => (
                <View key={item.id}>
                  <View style={styles.cart}>
                    <View style={{flexDirection: 'row'}}>
                      <View style={styles.cartImage}>
                        <Image
                          source={{uri: item?.images[0]?.img_url}}
                          resizeMode="contain"
                          style={{
                            width: 70,
                            height: 70,
                          }}
                        />
                      </View>
                      <View style={styles.cartTextContent}>
                        <Text
                          style={{
                            fontSize: 13,
                            fontFamily: 'Poppins-Medium',
                            color: colors.primaryBlue,
                          }}>
                          {item.product}
                        </Text>

                        <Text
                          style={{
                            fontSize: 13,
                            fontFamily: 'Poppins-Medium',
                            color: '#CFC6C6',
                          }}>
                          {item.business}
                        </Text>

                        <Text
                          style={{
                            fontSize: 13,
                            fontFamily: 'Poppins-Medium',
                            color: colors.black,
                            fontWeight: 'bold',
                          }}>
                          Tsh{' '}
                          {formatNumber(
                            item.quantity * item.selling_price,
                            0,
                            '.',
                            ',',
                          )}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={{
                        marginTop: 21,
                      }}
                      onPress={() => dispatch(removeItem(item.product_id))}>
                      <Text
                        style={{
                          color: colors.dangerRed,
                        }}>
                        Remove
                      </Text>
                    </TouchableOpacity>
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: 10,
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',

                          borderRadius: 20,
                          borderColor: '#333333',
                          borderWidth: 0.2,
                          width: 75,
                          height: 26,
                          backgroundColor: '#fafafa',
                        }}>
                        <TouchableOpacity
                          style={{
                            flex: 1,
                            marginVertical: 5,
                            marginLeft: 8,
                          }}
                          onPress={() => {
                            dispatch(decrement(item.id));
                          }}>
                          <Ionicons
                            name="remove"
                            color={colors.black}
                            size={15}
                          />
                        </TouchableOpacity>
                        <View style={{margin: 3}}>
                          <Text
                            style={{
                              alignItems: 'center',
                              fontSize: 14,
                            }}>
                            {item.quantity}
                          </Text>
                        </View>
                        <TouchableOpacity
                          style={{
                            flex: 1,
                            marginVertical: 5,
                            alignItems: 'flex-end',
                            marginRight: 8,
                          }}
                          onPress={() => {
                            dispatch(increment(item.product_id));
                          }}>
                          <Ionicons name="add" color={colors.black} size={15} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  <Divider />
                </View>
              ))
            ) : (
              <View style={styles.noContent}>
                <Text style={styles.noText}>No Products found</Text>
              </View>
            )}
          </View>
          {cart.length > 0 ? (
            <View
              style={{
                position: 'absolute',
                elevation: 4,
                bottom: 0,
                width: '100%',
                backgroundColor: colors.white,
                borderTopWidth: 0.1,
                borderTopColor: colors.darkGrey,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                  marginTop: 10,
                  marginHorizontal: 15,
                }}>
                <View
                  style={{
                    flex: 1,
                  }}>
                  <Text style={{fontSize: 15}}>TOTAL</Text>
                </View>
                <Text style={{fontSize: 17, fontWeight: 'bold'}}>
                  TSH {formatNumber(totalPrice, 0, '.', ',')}
                </Text>
              </View>
              <View
                style={{
                  marginLeft: 15,
                }}>
                <Button
                  loading={false}
                  onPress={() => navigation.navigate('DeliberyInfo')}>
                  <ButtonText>{`CHECKOUT (${total})`}</ButtonText>
                </Button>
              </View>
            </View>
          ) : (
            <View></View>
          )}
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  cart: {
    paddingBottom: 15,
    paddingTop: 10,
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },
  cartImage: {
    alignItems: 'center',
  },
  carts: {
    margin: 15,
    marginBottom: 80,
  },
  separator: {
    borderWidth: 0.1,
    backgroundColor: colors.grey,
    marginVertical: 15,
  },
  cartContent: {},
  noContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  noText: {
    fontSize: 19,
  },
  cartTextContent: {
    marginLeft: 12,
    width: 100,
  },
});

export default CartDetails;
