import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Dimensions,
  StyleSheet,
  Image,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Carousel from 'react-native-reanimated-carousel';
import {Divider} from 'react-native-paper';

import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import {globalStyles} from '../../style/global';
import {PharmStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<PharmStackParamList, 'ProductDetails'>;

const ProductDetails: React.FC<Props> = ({route}) => {
  const {product} = route.params;
  const width = Dimensions.get('window').width;

  return (
    <SafeAreaView>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled">
        <PageContainer>
          <BasicView>
            <View style={{flex: 1}}>
              <Carousel
                loop
                width={width}
                height={width / 1.2}
                autoPlay
                data={product.images}
                scrollAnimationDuration={1000}
                renderItem={({item}: {item: {img_url: string}}) => (
                  <View
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      justifyContent: 'center',
                    }}>
                    <Image
                      source={{uri: item.img_url}}
                      resizeMode="cover"
                      style={{
                        width,
                        height: width / 1.2,
                        borderRadius: 5,
                      }}
                    />
                  </View>
                )}
              />
            </View>
          </BasicView>

          <Divider />

          <BasicView>
            <Text style={[globalStyles.mediumHeading, {fontSize: 21}]}>
              About the product
            </Text>

            <View style={{margin: 8}}>
              <Text>Name:</Text>
              <Text>{`${product.product} (${product.generic_name})`}</Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                margin: 8,
              }}>
              <View>
                <Text>Quantity</Text>
                <Text>{product.available_qty}</Text>
              </View>
              <View>
                <Text>Price</Text>
                <Text>{product.selling_price}</Text>
              </View>
            </View>

            <View style={{margin: 8}}>
              <Text>Description</Text>
              <Text>{product.description}</Text>
            </View>
          </BasicView>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;
