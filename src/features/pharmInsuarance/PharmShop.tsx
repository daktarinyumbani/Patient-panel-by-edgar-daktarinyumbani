import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import React, {useEffect} from 'react';
import {PageContainer} from '../../components/PageContainer';
import {Container} from '../../components/Container';
import {globalStyles} from '../../style/global';
import {BasicView} from '../../components/BasicView';
import FloatCart from '../../components/FloatCart';
import Product from '../../components/Product';
import {RootStateOrAny, useSelector} from 'react-redux';
import {cartTotalSelector} from '../cart/cartSelectors';
import {useAppDispatch} from '../../app/store';
import {clear} from '../cart/cartSlice';
import {getProducts} from '../products/ProductSlice';
import Button from '../../components/Button';
import {colors} from '../../utils/colors';
import {ButtonText} from '../../components/ButtonText';

const PharmShop = ({route, navigation}: any) => {
  const total = useSelector(cartTotalSelector);
  const dispatch = useAppDispatch();

  const {shop} = route.params;

  const {loading, products} = useSelector(
    (state: RootStateOrAny) => state.products,
  );
  console.log('shoppp', shop);
  useEffect(() => {
    dispatch(getProducts({businessId: shop.id}));
  }, []);

  return (
    <>
      <SafeAreaView>
        <ScrollView
          horizontal={false}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps={'handled'}>
          <PageContainer>
            <BasicView
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text style={[globalStyles.mediumHeading, {fontSize: 23}]}>
                {shop?.name}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(`geo:${shop.latitude},${shop.longitude}`);
                }}
                style={{
                  backgroundColor: colors.darkGrey,
                  marginTop: 10,
                  borderRadius: 8,
                }}>
                <Text
                  style={{
                    color: colors.white,
                    paddingHorizontal: 8,

                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  Direction
                </Text>
              </TouchableOpacity>
            </BasicView>

            <BasicView
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}>
              {products.map((product: any) => (
                <Product
                  key={product.prduct_id}
                  onPress={() => {
                    navigation.navigate('ProductDetails', {
                      product: product,
                    });
                  }}
                  name={product?.product}
                  price={product?.selling_price}
                  img_url={product?.images[0]?.img_url}
                  product={product}
                />
              ))}
            </BasicView>
          </PageContainer>
        </ScrollView>
      </SafeAreaView>
      <FloatCart
        cart={total}
        onPress={() => navigation.navigate('CartDetails')}
      />
    </>
  );
};

export default PharmShop;
