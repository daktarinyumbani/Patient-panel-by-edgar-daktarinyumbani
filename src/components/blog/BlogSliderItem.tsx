import React from 'react';
import {Alert, View} from 'react-native';
import RenderHtml from 'react-native-render-html';

import TextView from '../../components/TextView';
import {colors} from '../../utils/colors';
import Card from '../../components/Card';

import {stripHtml, truncate} from '../../utils/utilts';

import {Dimensions} from 'react-native';
import {BlogImage} from './BlogImage';
import {RowView} from '../../components/Views';
import {useNavigation} from '@react-navigation/native';

const width = Dimensions.get('window').width;

const BlogSliderItem = ({item, index}: any) => {

  //console.log('blog 1111',item.item._embedded['wp:featuredmedia'][0].source_url);

  const navigation = useNavigation();

  const title = truncate(item.item.title.rendered, 45);
  const excerpt = truncate(stripHtml(item.item.excerpt.rendered), 150);
  // const picture = item.item._embedded['wp:featuredmedia'][0]
  // ? item.item._embedded['wp:featuredmedia'][0].source_url
  // : '';

 //  console.log('picture 987',item.item._embedded['wp:featuredmedia'][0].source_url);

  return (
    
    <Card
      width={width - 48}
      height={160}
      borderRadius={6}
      elevation={5}
      paddingVertical={0}
      paddingHorizontal={0}
      onPress={() => {
        navigation.navigate(
          'Blog' as never,
          {screen: 'ViewBlog', params: {id: item.item.id}} as never,
        );
      }}
    //  onPress={()=>console.log('ID::',item.item.id)}
      
      >
      <RowView>
        <View style={{flex: 0.4}}>
          {
            item.item._embedded['wp:featuredmedia'][0]?.source_url ?(
              <BlogImage
              style={{width: '100%', height: 160, borderRadius: 6}}
              source={{uri: item?.item?._embedded['wp:featuredmedia'][0]?.source_url}}
              resizeMode={'cover'}
            />
            ):(
              <BlogImage
              style={{width: '100%', height: 160, borderRadius: 6}}
              source={require('../../../assets/images/blog-default.png')}
              resizeMode={'cover'}
            />
            )
          }
     
        
        </View>
        <View
          style={{
            flex: 0.6,
            paddingVertical: 5,
            paddingHorizontal: 8,
            alignItems: 'flex-start',
          }}>
          <TextView color={colors.darkGrey} type="pageSubHeading">
            {title}
          </TextView>
          {/* <TextView
            color={colors.darkGrey}
            type="cardSubHeading"
            align="center">
            {item.subTitle}
          </TextView> */}

          <TextView color={colors.darkGrey} type="regular" fontSize={12}>
            {excerpt}
          </TextView>
        </View>
      </RowView>
    </Card>
  );
};

export default BlogSliderItem;
