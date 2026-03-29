import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';
import RenderHTML from 'react-native-render-html';
import IframeRenderer, {iframeModel} from '@native-html/iframe-plugin';
import WebView from 'react-native-webview';
import {RootStateOrAny, useSelector} from 'react-redux';

import {useAppDispatch} from '../../app/store';

import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import TextView from '../../components/TextView';
import {colors} from '../../utils/colors';

import {globalStyles} from '../../style/global';
import {BlogImage} from '../../components/blog/BlogImage';
import {getPost} from './blogSlice';

const renderers = {
  iframe: IframeRenderer,
};

const customHTMLElementModels = {
  iframe: iframeModel,
};

function ViewBlog({navigation, route}: any) {
  const dispatch = useAppDispatch();

  const {id} = route.params;
  

  const {loading, post} = useSelector((state: RootStateOrAny) => state.blog);

  const {width} = useWindowDimensions();

  const [blogPicture, setBlogPicture] = useState('');

  useEffect(() => {
    
    dispatch(getPost({id}));
  }, [id]);

  useEffect(() => {
    const picture = post?._embedded
      ? post?._embedded['wp:featuredmedia'][0]?.source_url
      : '';
    setBlogPicture(picture);
  }, [post]);

  const tagsStyles = {
    body: {
      whiteSpace: 'normal',
      color: 'gray',
    },
    a: {
      color: 'green',
    },
  };

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <PageContainer>
          {loading && (
            <BasicView style={globalStyles.marginTop30}>
              <ActivityIndicator size={30} color={colors.secondaryOrange} />
            </BasicView>
          )}

          {post && (
            <>
              <BlogImage
                style={{width: '100%', height: 200, borderRadius: 4}}
                source={{uri: blogPicture}}
                resizeMode={'cover'}
              />
              <BasicView>
                <View
                  style={{
                    width: '100%',
                    paddingHorizontal: 8,
                    paddingVertical: 8,
                  }}>
                  <TextView color={colors.primaryBlue} type="pageSubHeading">
                    {post?.title?.rendered}
                  </TextView>

                  {post?.content?.rendered && (
                    <View style={globalStyles.marginTop20}>
                      <RenderHTML
                        renderers={renderers}
                        WebView={WebView}
                        customHTMLElementModels={customHTMLElementModels}
                        renderersProps={{
                          iframe: {
                            scalesPageToFit: true,
                            webViewProps: {
                              /* Any prop you want to pass to iframe WebViews */
                            },
                          },
                        }}
                        contentWidth={width}
                        source={{html: post.content.rendered}}

                        // tagsStyles={tagsStyles}
                      />
                    </View>
                  )}
                </View>
              </BasicView>
            </>
          )}
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ViewBlog;
