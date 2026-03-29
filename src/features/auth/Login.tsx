import React, {useEffect, useRef} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ToastAndroid,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useForm, Controller} from 'react-hook-form';
import {useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import PhoneInput from 'react-native-phone-number-input';

import {userLogin} from './userSlice';
import {globalStyles} from '../../style/global';
import {useTogglePasswordVisibility} from '../../hooks/useTogglePasswordVisibility';
import {colors} from '../../utils/colors';
import {Container} from '../../components/Container';
import {BasicView} from '../../components/BasicView';
import Button from '../../components/Button';
import {ButtonText} from '../../components/ButtonText';
import {useAppDispatch, RootState} from '../../app/store';

interface LoginForm {
  phone: string;
  password: string;
}

const LoginScreen = ({navigation}: any) => {
  const dispatch = useAppDispatch();
  const {loading, message, user} = useSelector(
    (state: RootState) => state.user,
  );

  const isFocused = useIsFocused();
  const phoneInput = useRef<PhoneInput>(null);
  const {passwordVisibility, rightIcon, handlePasswordVisibility} =
    useTogglePasswordVisibility();

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<LoginForm>({
    defaultValues: {phone: '', password: ''},
  });

  // Show messages from Redux
  useEffect(() => {
    if (message) {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    }
  }, [message]);

  // Navigate when user is logged in
  useEffect(() => {
    if (user?.token) {
      navigation.reset({index: 0, routes: [{name: 'Root'}]});
    }
  }, [user, navigation]);

  // Handle form submission
  const onSubmit = async (data: LoginForm) => {
    if (loading) return; // Prevent double submission

    // Normalize phone number
    const phone = data.phone.trim().replace(/\D/g, '');
    if (!phone || !/^(255|254)\d{9}$/.test(phone)) {
      ToastAndroid.show('Invalid phone number format', ToastAndroid.SHORT);
      return;
    }

    try {
      // ✅ Dispatch login
      await dispatch(userLogin({phone, password: data.password})).unwrap();
    } catch (err: any) {
      // Show error without spamming logs
      ToastAndroid.show(err || 'Login failed', ToastAndroid.SHORT);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Container>
          <View style={globalStyles.centerView}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={globalStyles.verticalLogo}
            />
          </View>

          <Text style={globalStyles.largeHeading}>Login</Text>

          {/* Phone Input */}
          <BasicView>
            <Text style={globalStyles.inputFieldTitle}>Phone</Text>
            {isFocused && (
              <Controller
                control={control}
                name="phone"
                rules={{required: true}}
                render={({field: {onChange, value}}) => (
                  <PhoneInput
                    ref={phoneInput}
                    value={value}
                    defaultCode="TZ"
                    layout="first"
                    containerStyle={globalStyles.phoneInputContainer}
                    textContainerStyle={globalStyles.phoneInputTextContainer}
                    onChangeFormattedText={onChange} // Keep value in sync
                  />
                )}
              />
            )}
            {errors.phone && (
              <Text style={globalStyles.errorMessage}>
                Phone number is required
              </Text>
            )}
          </BasicView>

          {/* Password Input */}
          <BasicView>
            <Text style={globalStyles.inputFieldTitle}>Password</Text>
            <View style={globalStyles.passwordInputContainer}>
              <Controller
                control={control}
                name="password"
                rules={{required: true}}
                render={({field: {onChange, value}}) => (
                  <TextInput
                    style={globalStyles.passwordInputField}
                    secureTextEntry={passwordVisibility}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Password"
                  />
                )}
              />
              <TouchableOpacity onPress={handlePasswordVisibility}>
                <Icon name={rightIcon} size={20} color={colors.grey} />
              </TouchableOpacity>
            </View>
            {errors.password && (
              <Text style={globalStyles.errorMessage}>
                Password is required
              </Text>
            )}
          </BasicView>

          {/* Submit Button */}
          <Button
            loading={loading}
            onPress={handleSubmit(onSubmit)}>
            <ButtonText>Login</ButtonText>
          </Button>

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            style={globalStyles.marginTop10}>
            <Text style={globalStyles.touchablePlainTextSecondary}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            style={globalStyles.marginTop20}>
            <Text style={globalStyles.touchablePlainTextSecondary}>
              Don't have an account? Register
            </Text>
          </TouchableOpacity>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
