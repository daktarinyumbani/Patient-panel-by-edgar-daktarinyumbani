import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ToastAndroid,
  RefreshControl,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {globalStyles} from '../../style/global';
import {Container} from '../../components/Container';
import {BasicView} from '../../components/BasicView';
import DropDownPicker from 'react-native-dropdown-picker';

import {Controller, useForm} from 'react-hook-form';
import {TextInputField} from '../../components/TextInputField';
import Button from '../../components/Button';
import {ButtonText} from '../../components/ButtonText';
import {useAppDispatch} from '../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
import {createProduct, getAllProducts} from './ProductSlice';
import TextView from '../../components/TextView';
import {colors} from '../../utils/colors';

const AddProduct = ({navigation}: any) => {
  const {loading: productLoading, allProducts} = useSelector(
    (state: RootStateOrAny) => state.products,
  );

  const {user, loading} = useSelector((state: RootStateOrAny) => state.user);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState<{value: any; label: string}[]>([]);

  const dispatch = useAppDispatch();

  const [modalData, setModalData] = useState([]);
  const [message, setMessage] = useState('');

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      qty: '',
      buying_price: '',
      selling_price: '',
    },
  });

  useEffect(() => {
    dispatch(getAllProducts());
    if (allProducts) {
      let newItems: {value: any; label: string}[] = [];
      allProducts.map((product: any) => {
        newItems.push({
          value: product.id,
          label: `${product?.brand?.name}(${product?.generic?.name})`,
        });
      });
      setItems(newItems);
    }
  }, []);

  const [refreshing, setRefreshing] = useState(false);

  const setDisappearMessage = (message: any) => {
    setMessage(message);

    setTimeout(() => {
      setMessage('Successful created');
    }, 5000);
  };

  const addProduct = (data: any) => {
    dispatch(createProduct(data))
      .unwrap()
      .then(result => {
        // handle result here
        console.log('resultNew');
        console.log(result);

        // Log the result to inspect its structure
        console.log('createProduct result:', result);

        // Adjust the property access based on the actual result structure
        if (
          result &&
          typeof result === 'object' &&
          'message' in result &&
          (result as any).message === 'success'
        ) {
          ToastAndroid.show('Product created successfuly!', ToastAndroid.SHORT);
          navigation.navigate('ProductsScreen', {
            screen: 'ProductsScreen',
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
  };

  const onSubmit = async (data: any) => {
    data.product_id = value;
    data.business_id = user.business.id;
    if (value) {
      addProduct(data);
    }
  };

  const callGetProductsName = React.useCallback(() => {
    setRefreshing(true);

    dispatch(getAllProducts())
      .unwrap()
      .then(result => {
        setRefreshing(false);
      });

    if (allProducts) {
      let newItems: {value: any; label: string}[] = [];
      allProducts.map((product: any) => {
        newItems.push({
          value: product.id,
          label: `${product?.brand?.name}(${product?.generic?.name})`,
        });
      });
      setItems(newItems);
    }
  }, []);

  return (
    <SafeAreaView>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={callGetProductsName}
          />
        }>
        <Container>
          <View style={globalStyles.centerView}></View>
          <View>
            <Text style={globalStyles.mediumHeading}>Add Product</Text>
          </View>
          <View>
            <BasicView style={globalStyles.centerView}>
              <TextView fontSize={12} color={colors.dangerRed}>
                {message}
              </TextView>
            </BasicView>
            <BasicView>
              <View
                style={{
                  marginVertical: 20,
                }}>
                <Text
                  style={[
                    globalStyles.inputFieldTitle,
                    globalStyles.marginTop20,
                  ]}>
                  Choose product
                </Text>
                <DropDownPicker
                  open={open}
                  placeholder="Select Product"
                  listMode="SCROLLVIEW"
                  value={value}
                  items={items}
                  setOpen={setOpen}
                  setValue={setValue}
                  setItems={setItems}
                />
              </View>
            </BasicView>
            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Quantity
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter Quantity"
                    keyboardType="numeric"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="qty"
              />

              {errors.qty && (
                <Text style={globalStyles.errorMessage}>
                  Quantity is required
                </Text>
              )}
            </BasicView>
            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Buying price
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter buying price"
                    keyboardType="numeric"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="buying_price"
              />

              {errors.qty && (
                <Text style={globalStyles.errorMessage}>
                  Buying price is required
                </Text>
              )}
            </BasicView>
            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Selling price
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter selling price"
                    keyboardType="numeric"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="selling_price"
              />

              {errors.qty && (
                <Text style={globalStyles.errorMessage}>
                  Selling price is required
                </Text>
              )}
            </BasicView>
            <BasicView>
              <Button loading={productLoading} onPress={handleSubmit(onSubmit)}>
                <ButtonText>Add Product</ButtonText>
              </Button>
            </BasicView>
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddProduct;
