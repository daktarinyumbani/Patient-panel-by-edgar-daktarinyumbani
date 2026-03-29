import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import Databoard from '../../components/Databoard';
import {colors} from '../../utils/colors';
import FloatBtn from '../../components/FloatBtn';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import {Divider} from 'react-native-paper';
import ListItem from '../../components/list/ListItem';
import {useAppDispatch} from '../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
import {getMostRequested, getOutOfStocks, getProducts} from './ProductSlice';

const Products = ({navigation}: any) => {
  const dispatch = useAppDispatch();

  const [modalData, setModalData] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const {loading, products, mostRequestedProducts, outOfStocks} = useSelector(
    (state: RootStateOrAny) => state.products,
  );

  const {user, loading: loadingUser} = useSelector(
    (state: RootStateOrAny) => state.user,
  );

  useEffect(() => {
    dispatch(getMostRequested({businessId: user?.business.id}));
  }, []);

  useEffect(() => {
    dispatch(getOutOfStocks({businessId: user?.business.id}));
  }, []);

  const callGetProduct = React.useCallback(() => {
    setRefreshing(true);
    dispatch(getMostRequested({businessId: user?.business.id}));
    dispatch(getOutOfStocks({businessId: user?.business.id}));
    dispatch(getProducts({businessId: user?.business.id}))
      .unwrap()
      .then(result => {
        setRefreshing(false);
      });
  }, []);

  useEffect(() => {
    dispatch(getProducts({businessId: user?.business.id}));
  }, []);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const [sheetTitle, setSheetTitle] = useState('');

  // variables
  const snapPoints = useMemo(() => ['25%', '70%'], []);

  // callbacks
  const handlePresentModalPress = (title: any, data: any) =>
    useCallback(() => {
      setSheetTitle(title);
      setModalData(data);
      bottomSheetModalRef.current?.present();
    }, []);
  const handleSheetChanges = useCallback((index: number) => {}, []);

  return (
    <>
      <SafeAreaView>
        <ScrollView
          horizontal={false}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps={'handled'}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={callGetProduct}
            />
          }>
          <PageContainer>
            <BasicView>
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  marginTop: 50,
                }}>
                <Databoard
                  mainTitle="Most requested products"
                  number={mostRequestedProducts?.length}
                  onPress={handlePresentModalPress(
                    'Most requested packages',
                    mostRequestedProducts,
                  )}
                  color={colors.primaryBlue}
                />
                <Databoard
                  mainTitle="Out of stocks products"
                  number={outOfStocks?.length}
                  onPress={handlePresentModalPress(
                    'Out of stocks products',
                    outOfStocks,
                  )}
                  color={colors.secondaryOrange}
                />
              </View>
            </BasicView>
            <BasicView>
              <View
                style={{
                  marginTop: 10,
                }}>
                <Text style={styles.textTitle}>
                  All products({products?.length})
                </Text>

                {products?.map((product: any) => (
                  <ListItem
                    key={product.id}
                    avatarName={product.product}
                    title={`${product.product} (${product.generic_name})`}
                    description={` Qty: ${product.available_qty}`}
                    onPress={() =>
                      navigation.navigate('Product stocks', {
                        item: product,
                      })
                    }
                  />
                ))}
              </View>
            </BasicView>
          </PageContainer>
        </ScrollView>
        <FloatBtn
          onPress={() => {
            navigation.navigate('Add product');
          }}
          iconType="ios-add-outline"
        />
      </SafeAreaView>

      <BottomSheetModalProvider>
        <View style={styles.container}>
          <BottomSheetModal
            ref={bottomSheetModalRef}
            index={1}
            snapPoints={snapPoints}
            onChange={handleSheetChanges}>
            <BottomSheetScrollView
              contentContainerStyle={styles.contentContainer}>
              <Text style={styles.title}>{sheetTitle}</Text>

              {modalData?.map(product => (
                <TouchableOpacity key={product?.id}>
                  <View style={styles.listView}>
                    <View style={styles.productList}>
                      <Text>{`${product.product} (${product.generic_name})`}</Text>
                    </View>
                  </View>
                  <Divider />
                </TouchableOpacity>
              ))}
            </BottomSheetScrollView>
          </BottomSheetModal>
        </View>
      </BottomSheetModalProvider>
    </>
  );
};

const styles = StyleSheet.create({
  textTitle: {
    alignSelf: 'center',
    margin: 10,
    fontSize: 15,
    fontWeight: 'bold',
  },
  container: {
    margin: 10,
  },
  contentContainer: {
    marginHorizontal: 10,
  },
  title: {
    alignSelf: 'center',
    fontSize: 15,
    fontWeight: 'bold',
  },
  listView: {
    marginHorizontal: 5,
    marginVertical: 15,
  },
  firstList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
});

export default Products;
