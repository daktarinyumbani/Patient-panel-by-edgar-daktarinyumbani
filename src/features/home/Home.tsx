import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Carousel from 'react-native-snap-carousel';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import {useAppDispatch} from '../../app/store';

import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import TextView from '../../components/TextView';
import {colors} from '../../utils/colors';
import Card from '../../components/Card';
import RequestStatusView from '../../components/RequestStatusView';
import {globalStyles} from '../../style/global';
import BlogSliderItem from '../../components/blog/BlogSliderItem';
import {services} from '../../utils/app-services';
import {RootStateOrAny, useSelector} from 'react-redux';
import {getPosts} from '../blog/blogSlice';

const width = Dimensions.get('window').width;

function Home({navigation, route}: any) {
  const dispatch = useAppDispatch();

  const {loading, posts, post} = useSelector(
    (state: RootStateOrAny) => state.blog,
  );

  useEffect(() => {
    dispatch(getPosts());
  }, []);

  useEffect(() => {
    // setResults(results);
  }, [posts]);

  // console.log('posts',posts);
  // console.log('loading',loading);

  const sliderItem = ({item, index}: any) => {
    return (
      <Card
        width={width / 3 - 16}
        paddingHorizontal={2}
        marginHorizontal={16}
        marginVertical={30}
        onPress={() => {
          if (item.name == 'Pharm/Insurance/Dialysis') {
            navigation.navigate('PharmInsuaranceStack', {
              screen: 'PharmInsuarance',
              params: {
                currentService: {
                  key: item.key,
                  name: item.name,
                },
              },
            });
            console.log('loggg', item.name);
          } else {
            navigation.navigate('SearchStack', {
              screen: 'Search',
              params: {
                currentService: {
                  key: item.key,
                  name: item.name,
                },
              },
            });
          }
        }}>
        <FontAwesome5 name={item.icon} color={item.color} size={30} />
        <TextView color={colors.darkGrey} type="cardTitle" align="center">
          {item.name}
        </TextView>
      </Card>
    );
  };

  return (
    <SafeAreaView>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <PageContainer>
          <BasicView style={globalStyles.marginTop30}>
            <TextView color={colors.darkGrey} type="tabHeading">
              Services Provided
            </TextView>
          </BasicView>

          <View>
            <Carousel
              data={services}
              renderItem={sliderItem}
              sliderWidth={width}
              itemWidth={width / 3}
              inactiveSlideOpacity={1}
              inactiveSlideScale={1}
              sliderHeight={120}
              itemHeight={100}
              loop
              autoplay={true}
              enableMomentum={false}
              lockScrollWhileSnapping={true}
            />
          </View>

          <View>{/* <RequestStatusView /> */}</View>

          {/* 
          <BasicView style={globalStyles.marginTop20}>
            <TextView color={colors.darkGrey} type="pageSubHeading">
              Suggested for you
            </TextView>
          </BasicView> */}

          {/* <View>
            {loading && (
              <BasicView style={globalStyles.marginTop30}>
                <ActivityIndicator size={30} color={colors.secondaryOrange} />
              </BasicView>
            )}
            {posts && (
              <Carousel
                data={posts}
                renderItem={item => {
                  return <BlogSliderItem item={item} />;
                }}
                sliderWidth={width}
                itemWidth={width - 32}
                inactiveSlideOpacity={1}
                inactiveSlideScale={1}
                sliderHeight={180}
                itemHeight={160}
                loop
                autoplay={true}
                enableMomentum={false}
                // lockScrollWhileSnapping={true}
              />
            )}
          </View> */}
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Home;
