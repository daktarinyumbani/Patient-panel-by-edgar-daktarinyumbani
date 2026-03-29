import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Image,
  ActivityIndicator,
  Linking,
  Text,
  TouchableOpacity,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import styled from 'styled-components/native';
import {RootStateOrAny, useSelector} from 'react-redux';
import {useAppDispatch} from '../../app/store';

import {PageContainer} from '../../components/PageContainer';
import TextView from '../../components/TextView';

import {colors} from '../../utils/colors';
import Avatar from '../../components/Avatar';
import {RowView} from '../../components/Views';
import Button from '../../components/Button';
import {ButtonText} from '../../components/ButtonText';
import {BasicView} from '../../components/BasicView';
import RatingModal from './modals/RatingModal';
import {TouchableInfo} from '../../components/list/TouchableInfo';
import {globalStyles} from '../../style/global';
import {getRequest, postRating} from './serviceRequestSlice';
import {currencyFormatter} from '../../utils/utilts';
import RatingStars from '../../components/RatinsStars';
import {SITE_URL} from '../../utils/config';
import PaymentInstructionsModal from './modals/PaymentInstructionsModal';

const ProfileAvatarContainer = styled.View`
  align-items: flex-start;
`;

const AltPillView = styled.View`
  padding-horizontal: 16px;
  padding-vertical: 5px;
  background-color: ${colors.secondaryOrange};
  border-radius: 14px;
  align-self: baseline;
  elevation: 4;
`;

const Border = styled.View`
  border-bottom-width: 1px;
  border-bottom-color: ${colors.alsoLightGrey};
`;

const SimpleCard = styled.View`
  border-width: 1px;
  border-color: ${colors.justGrey};
  padding: 10px;
  border-radius: 12px;
  margin-top: 10px;
`;

const SimpleTouchableCard = styled.TouchableOpacity`
  border-width: 1px;
  border-color: ${colors.justGrey};
  padding: 10px;
  border-radius: 12px;
  margin-top: 10px;
`;

function ViewConsultation({navigation, route}: any) {
  const {id, service} = route.params;

  const {loading, request} = useSelector(
    (state: RootStateOrAny) => state.serviceRequests,
  );
  const {config} = useSelector((state: RootStateOrAny) => state.user);

  const dispatch = useAppDispatch();

  const [isModalVisible, setModalVisible] = useState(false);
  const [isPaymentsModalVisible, setPaymentsModalVisible] = useState(false);
  const [currentPaymentInstructions, setCurrentPaymentInstructions] =
    useState(null);

  useEffect(() => {
    dispatch(getRequest(id));
  }, [id]);

  const postReview = ({comment, rating}: any) => {
    toggleModal();
    dispatch(postRating({comment, rating, service_request_id: id}))
      .unwrap()
      .then(result => {
        // handle result here
        console.log('result');
        console.log(result);

        if (result.status) {
          dispatch(getRequest(id));
        } else {
          console.log('dont do anything');
        }
      })
      .catch(rejectedValueOrSerializedError => {
        // handle error here
        console.log('error');
        console.log(rejectedValueOrSerializedError);
      });
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const togglePaymentsModal = () => {
    setPaymentsModalVisible(!isPaymentsModalVisible);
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

          {request && request?.service_provider && (
            <>
              <BasicView style={{marginBottom: 25}}>
                <ProfileAvatarContainer>
                  <Avatar
                    name={`${request.service_provider.user.first_name} ${request.service_provider.user.last_name}`}
                    dimensions={90}
                  />
                </ProfileAvatarContainer>

                <View style={{flex: 0.75}}>
                  <TextView
                    fontSize={26}
                    color={colors.darkGrey}
                    type="tabHeading">
                    {`${request.service_provider.user.first_name} ${request.service_provider.user.last_name}`}
                  </TextView>
                  <View style={{marginTop: 10}}>
                    <TextView
                      fontSize={14}
                      color={colors.secondaryOrange}
                      type="semiBold">
                      {request.service_provider.specialty.name} |{' '}
                      {request.service.name}
                    </TextView>
                  </View>
                  <View style={{marginVertical: 15}}>
                    <TextView
                      fontSize={14}
                      color={colors.justGrey}
                      type="light"
                      textTransform="uppercase">
                      <FontAwesome5
                        name="circle"
                        color={
                          request.status.toUpperCase() ===
                          'complete'.toUpperCase()
                            ? colors.successGreen
                            : colors.justGrey
                        }
                        size={11}
                        solid
                      />{' '}
                      {request.status}
                    </TextView>
                  </View>

                  <AltPillView>
                    <TextView fontSize={12} color={colors.white} type="regular">
                      {currencyFormatter.format(request.service_provider.cost)}
                    </TextView>
                  </AltPillView>
                </View>
              </BasicView>

              <Border />

              <BasicView style={{marginTop: 15, marginBottom: 25}}>
                <TextView
                  fontSize={26}
                  color={colors.darkGrey}
                  type="tabHeading">
                  Rating &amp; Contact Details
                </TextView>

                <TouchableInfo
                  onPress={() => {
                    Linking.openURL(
                      `tel:${request.service_provider.user.phone}`,
                    );
                  }}>
                  <TextView
                    fontSize={14}
                    color={colors.darkGrey}
                    type="regular">
                    <FontAwesome5
                      name="phone"
                      color={colors.successGreen}
                      size={15}
                      solid
                    />{' '}
                    {request.service_provider.user.phone}
                  </TextView>
                </TouchableInfo>

                {!request.review && (
                  <Button
                    onPress={() => toggleModal()}
                    backgroundColor={colors.darkGrey}
                    height={55}
                    elevation={4}>
                    <ButtonText>Rate Service</ButtonText>
                  </Button>
                )}
              </BasicView>

              <>
                <Border />

                <BasicView style={{marginTop: 15, marginBottom: 25}}>
                  {/* {config?.payment_methods.map((singleConfig: any) => {
                      return (
                        <SimpleTouchableCard
                          onPress={() => {
                            setCurrentPaymentInstructions(singleConfig);
                            togglePaymentsModal();
                          }}>
                          <RowView style={{alignItems: 'center'}}>
                            <View style={{flex: 0.45}}>
                              <Image
                                source={{
                                  uri: `${SITE_URL}${singleConfig.image}`,
                                }}
                                style={{
                                  width: '80%',
                                  height: 70,
                                }}
                              />
                            </View>
                            <View style={{flex: 0.55}}>
                              <TextView
                                fontSize={16}
                                color={colors.darkGrey}
                                type="semiBold">
                                {singleConfig.name}
                              </TextView>
                              <TextView
                                fontSize={22}
                                color={colors.darkGrey}
                                type="semiBold">
                                {singleConfig.number}
                              </TextView>
                            </View>
                          </RowView>
                        </SimpleTouchableCard>
                      );
                    })} */}

                  <BasicView>
                    <TouchableOpacity
                      onPress={() => {
                        togglePaymentsModal();
                      }}
                      style={{
                        backgroundColor: colors.primaryBlue,
                        alignItems: 'center',
                        borderRadius: 10,
                      }}>
                      <Text
                        style={{
                          padding: 10,
                          color: colors.white,
                          fontSize: 20,
                        }}>
                        Make Payment
                      </Text>
                    </TouchableOpacity>
                  </BasicView>
                </BasicView>
              </>

              {request.review && (
                <>
                  <Border />

                  <BasicView style={{marginTop: 15, marginBottom: 25}}>
                    <TextView
                      fontSize={26}
                      color={colors.darkGrey}
                      type="tabHeading">
                      Review
                    </TextView>
                    <SimpleCard>
                      <View
                        style={{
                          flex: 1,
                          paddingVertical: 5,
                          paddingHorizontal: 8,
                          paddingLeft: 15,
                        }}>
                        <View style={{marginVertical: 10}}>
                          <RatingStars rating={request.review.rating} />
                        </View>
                        {/* <TextView fontSize={20} color={colors.darkGrey} type="tabHeading">
          Rating title name
        </TextView> */}

                        <TextView
                          color={colors.darkGrey}
                          type="light"
                          fontSize={20}>
                          {request.review.comment}
                        </TextView>
                      </View>
                    </SimpleCard>
                  </BasicView>
                </>
              )}
            </>
          )}
        </PageContainer>
      </ScrollView>

      <RatingModal
        cancel={toggleModal}
        confirm={postReview}
        visible={isModalVisible}
      />

      {currentPaymentInstructions && (
        <PaymentInstructionsModal
          cancel={togglePaymentsModal}
          paymentMethod={currentPaymentInstructions}
          visible={isPaymentsModalVisible}
        />
      )}
    </SafeAreaView>
  );
}

export default ViewConsultation;
