import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ToastAndroid,
  RefreshControl,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';
import {colors} from '../../utils/colors';
import ItemData from '../../components/ItemData';
import ActionLoader from '../../components/ActionLoader';
import MoreItemDetail from '../../components/MoreItemDetails';
import {RootStateOrAny, useSelector} from 'react-redux';
import {deleteProductStock, getProductStocks} from './ProductSlice';
import {useAppDispatch} from '../../app/store';
import EditItemDetails from '../../components/EditItemDetails';

const ProductStockDetails = ({route, navigation}: any) => {
  const {item} = route.params;

  const [refreshing, setRefreshing] = useState(false);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['25%', '80%'], []);
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleSheetChanges = useCallback((index: number) => {}, []);
  const dispatch = useAppDispatch();

  const {loading, productStocks} = useSelector(
    (state: RootStateOrAny) => state.products,
  );

  const {user, loading: loadingUser} = useSelector(
    (state: RootStateOrAny) => state.user,
  );

  useEffect(() => {
    dispatch(
      getProductStocks({
        businessId: user?.business.id,
        productId: item.product_id,
      }),
    );
  }, []);

  type ProductStock = {
    id: number;
    banch: string;
    qty?: number;
    status?: string;
    date?: string;
    // add other properties as needed
  };

  const [itemSelected, setItemSelected] = useState<ProductStock | null>(null);
  const [itemData, setItemData] = useState<ProductStock | {}>({});
  const [action, setAction] = useState(null);

  const functFloatView = (itemD: any) => {
    if (
      'banch' in itemData &&
      itemD.banch === (itemData as ProductStock).banch
    ) {
      //  setFloatView(false);
      setItemData({});
    } else {
      //
      //  setFloatView(true);
      setItemData(itemD);
    }
  };

  const callGetStocks = React.useCallback(() => {
    setRefreshing(true);

    dispatch(
      getProductStocks({
        businessId: user?.business.id,
        productId: item.product_id,
      }),
    )
      .unwrap()
      .then(result => {
        setRefreshing(false);
      });
  }, []);

  const [message, setMessage] = useState('');

  const setDisappearMessage = (message: any) => {
    setMessage(message);
  };

  const comFirmAlert = () => {
    Alert.alert(
      `Do you want to delete #${itemSelected?.banch} item?`,
      'If you press confirm button, You will delete this data',
      [
        {
          text: 'Confirm',
          onPress: () => {
            if (
              itemSelected &&
              'id' in itemSelected &&
              itemSelected.id !== null
            ) {
              console.log('irm selected', itemSelected.id);
              //data.stockId=itemData.id;
              dispatch(deleteProductStock({stockId: itemSelected.id}))
                .unwrap()
                .then(result => {
                  // handle result here

                  console.log(result);

                  if (result.status) {
                    ToastAndroid.show(
                      'successfuly deleted!',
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
            }
          },
        },
        {
          text: 'Cancel',
          onPress: () => {},
        },
      ],
    );
  };

  const getSelectedItem = (itemSelected: ProductStock) => {
    setItemSelected(itemSelected);
  };
  const getActionType = (action: any) => {
    setAction(action);
  };

  return (
    <View>
      <ScrollView
        style={styles.wrapper}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={callGetStocks} />
        }>
        <View>
          {loading ? (
            <ActionLoader action="delete" text="Deleting please wait" />
          ) : (
            <View />
          )}

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              borderBottomWidth: 1,
              borderColor: colors.black,
            }}>
            <View>
              <Text>Bunch#</Text>
            </View>
            <View>
              <Text>Qty</Text>
            </View>
            <View>
              <Text>Stock</Text>
            </View>
            <View>
              <Text>Date</Text>
            </View>
            <View>
              <Text>Action</Text>
            </View>
          </View>
          {!loading ? (
            productStocks?.length > 0 ? (
              productStocks.map((itemD: ProductStock) => (
                <ItemData
                  item={itemD}
                  key={itemD.id}
                  banch={itemD.banch}
                  qty={itemD.qty}
                  stock={itemD.status}
                  getSelectedItem={getSelectedItem}
                  getActionType={getActionType}
                  date={itemD.date}
                  onPressDelete={comFirmAlert}
                  onPressEdit={handlePresentModalPress}
                  onPressMore={handlePresentModalPress}
                />
              ))
            ) : (
              <View>
                <Text>No results found</Text>
              </View>
            )
          ) : (
            <View>
              <Text>Loading</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <BottomSheetModalProvider>
        <View style={styles.container}>
          <BottomSheetModal
            ref={bottomSheetModalRef}
            index={1}
            snapPoints={snapPoints}
            onChange={handleSheetChanges}>
            <BottomSheetScrollView
              contentContainerStyle={styles.contentContainer}>
              <Text style={styles.title}>
                {action == 'view'
                  ? `Details for banch #${itemSelected?.banch}`
                  : `Edit item #${itemSelected?.banch}`}
              </Text>
              {itemSelected && action == 'view' ? (
                <MoreItemDetail itemSelected={itemSelected} />
              ) : (
                <EditItemDetails itemSelected={itemSelected} />
              )}
            </BottomSheetScrollView>
          </BottomSheetModal>
        </View>
      </BottomSheetModalProvider>
    </View>
  );
};

export default ProductStockDetails;

const styles = StyleSheet.create({
  wrapper: {
    height: '100%',
  },
  container: {
    margin: 10,
  },

  action: {
    margin: 10,
    borderBottomWidth: 0.5,
    borderColor: colors.darkGrey,
  },
  actionText: {
    margin: 7,
  },
  contentContainer: {
    marginHorizontal: 10,
  },
  title: {
    alignSelf: 'center',
    fontSize: 15,
    fontWeight: 'bold',
  },
  item: {
    margin: 5,
  },
  textTitle: {
    fontSize: 15,
    marginVertical: 2,
  },
  mainDiv: {
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGrey,
  },
});
