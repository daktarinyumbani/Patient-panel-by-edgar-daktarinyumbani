import React, {useEffect, useRef, useState} from 'react';
import {View, Dimensions, TouchableOpacity, ScrollView} from 'react-native';
import styled from 'styled-components/native';
import Modal from 'react-native-modal';
// import Carousel from 'react-native-snap-carousel';
import {RadioButton} from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {Picker} from '@react-native-picker/picker';

import {colors} from '../../../../utils/colors';
import {BasicView} from '../../../../components/BasicView';
import {globalStyles} from '../../../../style/global';
import GooglePlacesInput from '../../../../components/GooglePlacesInput';
import TextView from '../../../../components/TextView';
import Card from '../../../../components/Card';
import {services} from '../../../../utils/app-services';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

export const ModalView = styled.SafeAreaView`
  flex: 1;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
`;

export const Container = styled.View`
  width: ${width}px;
  height: ${height * 0.65}px;
  background-color: ${colors.white};
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  padding-top: 10px;
`;

export const ModalHandle = styled.View`
  width: 100px;
  height: 7px;
  background-color: ${colors.primaryBlue};
  border-radius: 10px;
  align-self: center;
`;

export const ModalFooter = styled.View`
  width: ${width}px;
  height: 80px;
  background-color: ${colors.white};
  padding-vertical: 10px;
  justify-self: flex-end;
`;

function FilterModal({
  categories,
  specialties,
  service,
  visible,
  cancel,
  selectSpecialty,
  selectCategory,
  selectService,
  selectLocation,
}: any) {
  const [category, setCategory] = useState('');

  const [selectedService, setSelectedService] = useState(service);

  useEffect(() => {
    setSelectedService(service);
  }, [service]);

  // TODO confirm if theres use in the carousel
  // const categoryRadioSliderItem = ({item, index}: any) => {
  //   return <RadioButtonCard item={item} index={index} />;
  // };

  const RadioButtonCard = ({item, index}: any) => {
    return (
      <Card
        width={(width - 64) / 4}
        paddingHorizontal={2}
        paddingVertical={0}
        // marginHorizontal={16}
        marginVertical={20}
        borderRadius={8}
        elevation={4}
        height={70}>
        <RadioButton.Item
          style={{
            borderRadius: 8,
            width: '100%',
            flexDirection: 'column-reverse',
          }}
          label={item.name}
          labelStyle={globalStyles.radioButtonLabel}
          color={colors.secondaryOrange}
          position="trailing"
          value={item.key}
          status={category === item.key ? 'checked' : 'unchecked'}
          onPress={() => {
            setCategory(item.key);
            selectCategory(item);
          }}
        />
      </Card>
    );
  };

  const IconCard = ({item, index}: any) => {
    return (
      <Card
        width={(width - 64) / 4}
        paddingHorizontal={2}
        paddingVertical={0}
        marginHorizontal={4}
        marginVertical={10}
        borderRadius={8}
        elevation={4}
        height={70}
        onPress={() => {
          selectSpecialty(item);
        }}>
        <FontAwesome5 name={item.icon} color={colors.primaryBlue} size={30} />
        <TextView color={colors.darkGrey} type="cardTitle" align="center">
          {item.name}
        </TextView>
      </Card>
    );
  };

  // let scrollViewRef: React.RefObject<ScrollView>;
  // scrollViewRef = React.createRef();

  const scrollViewRef = useRef<ScrollView>();

  const [scrollOffset, setScrollOffset] = useState(null);

  const handleOnScroll = (event: any) => {
    setScrollOffset({
      scrollOffset: event.nativeEvent.contentOffset.y,
    } as any);
  };
  const handleScrollTo = (p: any) => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo(p);
    }
  };

  return (
    <View style={{flex: 1, borderWidth: 1}}>
      <Modal
        style={{margin: 0, padding: 0}}
        isVisible={visible}
        swipeDirection="up"
        useNativeDriver={true}
        onBackdropPress={() => {
          cancel();
        }}
        hideModalContentWhileAnimating={true}
        // onSwipeComplete={cancel}
        // swipeDirection={['down']}
        scrollTo={handleScrollTo}
        scrollOffset={scrollOffset as any}
        scrollOffsetMax={400 - 300} // content height - ScrollView height
        propagateSwipe={true}>
        {/* <ModalContainer>
          <Text>Hello!</Text>

          <Button title="Hide modal" onPress={cancel} />
        </ModalContainer> */}
        <ModalView>
          <Container>
            <ModalHandle />
            <BasicView style={globalStyles.marginTop30}>
              <TextView
                type="semiBold"
                color={colors.primaryBlue}
                fontSize={30}>
                Filter doctors
              </TextView>
            </BasicView>

            <ScrollView keyboardShouldPersistTaps={'handled'}>
              <BasicView>
                <Picker
                  style={globalStyles.pickerInput}
                  selectedValue={selectedService}
                  onValueChange={(itemValue, itemIndex) => {
                    setSelectedService(itemValue);
                    const serviceFind = services.find(x => x.key === itemValue);
                    selectService(serviceFind);
                  }}>
                  <Picker.Item label="-- Select Service --" value="" />
                  {services.map(service => {
                    return (
                      <Picker.Item label={service.name} value={service.key} />
                    );
                  })}
                </Picker>
              </BasicView>

              <ScrollView keyboardShouldPersistTaps={'handled'}>
                <BasicView style={globalStyles.marginTop20}>
                  <GooglePlacesInput
                    placeholder="Enter location"
                    setLocation={selectLocation}
                  />
                </BasicView>
              </ScrollView>

              <BasicView
                style={[
                  globalStyles.marginTop10,
                  {
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  },
                ]}>
                {/*<Carousel
                data={categories}
                renderItem={categoryRadioSliderItem}
                sliderWidth={width}
                itemWidth={width / 4}
                inactiveSlideOpacity={1}
                inactiveSlideScale={1}
                sliderHeight={80}
                itemHeight={60}
                activeSlideAlignment="start"
              />*/}

                {categories.map((category: any) => {
                  return (
                    <RadioButtonCard item={category} index={category.id} />
                  );
                })}
              </BasicView>

              <BasicView>
                {specialties.length > 0 && (
                  <TextView
                    type="semiBold"
                    color={colors.secondaryOrange}
                    fontSize={20}>
                    Select specialty
                  </TextView>
                )}
              </BasicView>

              <BasicView
                style={[
                  globalStyles.marginTop10,
                  {
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                  },
                ]}>
                {specialties.map((specialty: any) => {
                  return <IconCard item={specialty} index={specialty.id} />;
                })}
              </BasicView>
            </ScrollView>
          </Container>
          <ModalFooter>
            <BasicView>
              <TouchableOpacity
                onPress={() => cancel()}
                style={globalStyles.smallTransparentButton}>
                <TextView
                  type="semiBold"
                  fontSize={16}
                  color={colors.dangerRed}>
                  Cancel
                </TextView>
              </TouchableOpacity>
            </BasicView>
          </ModalFooter>
        </ModalView>
      </Modal>
    </View>
  );
}

export default FilterModal;
