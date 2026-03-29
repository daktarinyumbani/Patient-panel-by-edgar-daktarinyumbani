import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
} from 'react-native';
import {colors} from '../utils/colors';

const RadioButton = ({
  radioArray,
  image,
  title,
  setRadioValue,
  radioValue,
  showInput,
  setInputVisible,
  inputVisible,
  paymentNumber,
  setPaymentNumber,
}: any) => {
  const handleRadioPress = (res: any) => {
    setRadioValue(res.id);
    setInputVisible(res.id);
  };

  return (
    <View style={styles.outerContainer}>
      <Text style={styles.chooseText}>{title}</Text>

      {radioArray.map(res => (
        <View style={{marginBottom: 10}}>
          <View key={res.id} style={styles.container}>
            <TouchableOpacity
              style={styles.radioCircle}
              onPress={() => {
                handleRadioPress(res);
              }}>
              {radioValue === res.id && <View style={styles.selectedRb} />}
            </TouchableOpacity>
            <View>
              <Text style={styles.radioText}>{res.name}</Text>
            </View>
            <View style={{flex: 1, alignContent: 'flex-end', marginLeft: 50}}>
              {image && (
                <Image
                  source={{uri: res.img_url}}
                  resizeMode="contain"
                  style={{
                    width: 35,
                    height: 35,
                  }}
                />
              )}
            </View>
          </View>
          {showInput &&
            radioValue === res.id &&
            !['4', '5'].includes(res.id) && (
              <TextInput
                placeholder={`${res.name} number`}
                keyboardType="numeric"
                style={styles.inputField}
                value={paymentNumber}
                onChangeText={text => setPaymentNumber(text)}
              />
            )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    marginHorizontal: 5,
  },
  container: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  chooseText: {
    fontSize: 17,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  radioText: {
    fontSize: 16,
    color: colors.black,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#616161',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  selectedRb: {
    width: 10,
    height: 10,
    borderRadius: 50,
    backgroundColor: '#616161',
  },
  inputField: {
    // flex: 1,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: colors.black,
    paddingHorizontal: 10,
  },
});

export default RadioButton;
