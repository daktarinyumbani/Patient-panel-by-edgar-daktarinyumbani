import React, {useEffect, useRef, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ToastAndroid,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {useForm, Controller} from 'react-hook-form';
import {useSelector} from 'react-redux';
import PhoneInput from 'react-native-phone-number-input';
import DropDownPicker from 'react-native-dropdown-picker';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import Pdf from 'react-native-pdf';
import {firebase} from '@react-native-firebase/storage';
import RNFS from 'react-native-fs';

import {useTogglePasswordVisibility} from '../../hooks/useTogglePasswordVisibility';
import {globalStyles} from '../../style/global';
import {colors} from '../../utils/colors';
import {Container} from '../../components/Container';
import {BasicView} from '../../components/BasicView';
import {TextInputField} from '../../components/TextInputField';
import Button from '../../components/Button';
import {ButtonText} from '../../components/ButtonText';
import {useAppDispatch} from '../../app/store';
import {userRegister} from './userSlice';

interface RegisterFormValues {
  phone: string;
  first_name: string;
  last_name: string;
  password: string;
  business_name?: string;
}

const RegisterScreen = ({navigation}: any) => {
  const dispatch = useAppDispatch();
  const {loading} = useSelector((state: any) => state.user);
  const {passwordVisibility, rightIcon, handlePasswordVisibility} =
    useTogglePasswordVisibility();
  const phoneInput = useRef<PhoneInput>(null);

  const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);
  const [accountType, setAccountType] = useState<string>('');
  const [showUploadView, setShowUploadView] = useState(false);
  const [fileDoc, setFileDoc] = useState<DocumentPickerResponse[] | null>(null);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const items = [
    {label: 'Patient/User', value: 'patient'},
    {label: 'Wholesaler', value: 'wholesaler'},
    {label: 'Retailer', value: 'retailer'},
    {label: 'Dialysis', value: 'dialysis'},
    {label: 'Insurance agency', value: 'insurance'},
  ];

  useEffect(() => {
    if (message) {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    }
  }, [message]);

  const normalizePhone = (phone: string) => {
    let p = phone.replace(/\D/g, '');
    if (p.startsWith('0')) p = p.slice(1);
    if (p.length === 9) p = '255' + p;
    return p;
  };

  const onAccountChange = (val: string | null) => {
    const value = val || '';
    setAccountType(value);
    setShowUploadView(value !== 'patient');
    if (value === 'patient') setFileDoc(null);
  };

  const makeId = (length: number) => {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const getPathForFirebaseStorage = async (uri: string) => {
    const tempPath = `${RNFS.TemporaryDirectoryPath}/${makeId(10)}`;
    await RNFS.copyFile(uri, tempPath);
    return tempPath;
  };

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<RegisterFormValues>({
    defaultValues: {
      phone: '',
      first_name: '',
      last_name: '',
      password: '',
      business_name: '',
    },
  });

  const removeAttachment = () => setFileDoc(null);

  const selectFileDoc = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
      });
      setFileDoc(res);
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        ToastAndroid.show(`File selection failed`, ToastAndroid.LONG);
      }
    }
  };

  const showTempMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 5000);
  };

  const onSubmit = async (data: RegisterFormValues) => {
    if (!accountType) return showTempMessage('Select account type');

    let phone = normalizePhone(data.phone);
    if (!/^(255|254)\d{9}$/.test(phone))
      return showTempMessage('Invalid phone number format');

    const payload: any = {
      first_name: data.first_name.trim(),
      last_name: data.last_name.trim(),
      phone,
      password: data.password,
      account: accountType,
    };

    if (accountType !== 'patient') {
      if (!data.business_name)
        return showTempMessage('Business name is required');
      payload.business_name = data.business_name.trim();

      if (fileDoc?.length) {
        try {
          const writePerm = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          );
          const readPerm = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          );
          if (
            writePerm !== PermissionsAndroid.RESULTS.GRANTED ||
            readPerm !== PermissionsAndroid.RESULTS.GRANTED
          )
            return showTempMessage('Storage permissions are required.');

          setUploadingDoc(true);
          const fileExt = fileDoc[0].type?.split('/').pop() || 'pdf';
          const fileName = `${makeId(10)}.${fileExt}`;
          const fileUri = await getPathForFirebaseStorage(fileDoc[0].uri);
          const storageRef = firebase
            .storage()
            .ref(`businesses/docs/${fileName}`);
          await storageRef.putFile(fileUri);
          payload.doc_url = await storageRef.getDownloadURL();
        } finally {
          setUploadingDoc(false);
        }
      }
    }

    try {
      const result = await dispatch(userRegister(payload)).unwrap();
      if (result?.token) {
        ToastAndroid.show('Registered successfully!', ToastAndroid.SHORT);
        navigation.reset({index: 0, routes: [{name: 'Login'}]});
      } else {
        showTempMessage('Registration failed.');
      }
    } catch (err: any) {
      if (typeof err === 'string') return showTempMessage(err);
      if (err?.message?.includes('422') && err?.errors) {
        const messages = Object.values(err.errors).flat().join('\n');
        return showTempMessage(messages || 'Validation failed.');
      }
      if (
        err?.includes?.('already been taken') ||
        err?.message?.includes('already been taken')
      ) {
        return showTempMessage('This phone number is already registered.');
      }
      showTempMessage(err?.message || 'Unexpected error occurred.');
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <Container>
          <View style={globalStyles.centerView}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={globalStyles.verticalLogo}
            />
          </View>

          <Text style={globalStyles.largeHeading}>Register</Text>

          {message ? (
            <BasicView style={globalStyles.centerView}>
              <Text style={globalStyles.errorMessage}>{message}</Text>
            </BasicView>
          ) : null}

          {/* Phone */}
          <BasicView>
            <Text
              style={[globalStyles.inputFieldTitle, globalStyles.marginTop10]}>
              Phone
            </Text>
            <Controller
              control={control}
              name="phone"
              rules={{required: true}}
              render={({field: {onChange, value}}) => (
                <PhoneInput
                  ref={phoneInput}
                  placeholder="700 111 222"
                  defaultValue={value}
                  defaultCode="TZ"
                  layout="first"
                  onChangeFormattedText={onChange}
                  countryPickerProps={{
                    countryCodes: ['TZ', 'KE', 'UG', 'RW', 'BI'],
                  }}
                  containerStyle={globalStyles.phoneInputContainer}
                  textContainerStyle={globalStyles.phoneInputTextContainer}
                  textInputStyle={globalStyles.phoneInputField}
                  textInputProps={{maxLength: 9}}
                  withDarkTheme
                  withShadow
                  autoFocus
                />
              )}
            />
            {errors.phone && (
              <Text style={globalStyles.errorMessage}>
                Phone number is required.
              </Text>
            )}
          </BasicView>

          {/* Names */}
          <BasicView>
            <Text
              style={[globalStyles.inputFieldTitle, globalStyles.marginTop20]}>
              First Name
            </Text>
            <Controller
              control={control}
              name="first_name"
              rules={{required: true, maxLength: 50}}
              render={({field: {onChange, value}}) => (
                <TextInputField
                  placeholder="Enter First Name"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.first_name && (
              <Text style={globalStyles.errorMessage}>
                First name is required.
              </Text>
            )}
          </BasicView>

          <BasicView>
            <Text
              style={[globalStyles.inputFieldTitle, globalStyles.marginTop20]}>
              Last Name
            </Text>
            <Controller
              control={control}
              name="last_name"
              rules={{required: true, maxLength: 50}}
              render={({field: {onChange, value}}) => (
                <TextInputField
                  placeholder="Enter Last Name"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.last_name && (
              <Text style={globalStyles.errorMessage}>
                Last name is required.
              </Text>
            )}
          </BasicView>

          {/* Password */}
          <BasicView>
            <Text
              style={[globalStyles.inputFieldTitle, globalStyles.marginTop20]}>
              Password
            </Text>
            <View style={globalStyles.passwordInputContainer}>
              <Controller
                control={control}
                name="password"
                rules={{required: true, minLength: 8}}
                render={({field: {onChange, value}}) => (
                  <TextInput
                    style={globalStyles.passwordInputField}
                    secureTextEntry={passwordVisibility}
                    placeholder="Enter Password"
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              <TouchableOpacity onPress={handlePasswordVisibility}>
                <Icon name={rightIcon} size={20} color={colors.grey} />
              </TouchableOpacity>
            </View>
            {errors.password && (
              <Text style={globalStyles.errorMessage}>
                Password is required.
              </Text>
            )}
          </BasicView>

          {/* Account Dropdown */}
          <BasicView>
            <View style={{width: '100%'}}>
              <DropDownPicker
                open={open}
                value={accountType || null}
                items={items}
                setOpen={setOpen}
                setValue={setAccountType}
                setItems={() => {}}
                placeholder="Select Account"
                placeholderStyle={{color: '#999', fontSize: 14}}
                textStyle={{fontSize: 14}}
                labelStyle={{fontSize: 14}}
                onChangeValue={(val: string | null) => onAccountChange(val)}
              />
            </View>
          </BasicView>

          {/* Business Upload */}
          {showUploadView && (
            <View>
              <BasicView>
                <Text
                  style={[
                    globalStyles.inputFieldTitle,
                    globalStyles.marginTop20,
                  ]}>
                  Business Name
                </Text>
                <Controller
                  control={control}
                  name="business_name"
                  rules={{required: true, maxLength: 100}}
                  render={({field: {onChange, value}}) => (
                    <TextInputField
                      placeholder="Enter Business Name"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
                {errors.business_name && (
                  <Text style={globalStyles.errorMessage}>
                    Business name is required
                  </Text>
                )}
              </BasicView>

              <BasicView>
                <View style={globalStyles.uploadView}>
                  <Text style={{fontSize: 12}}>
                    {fileDoc ? 'File Attached' : 'Attach Authorization permit'}
                  </Text>
                  <View style={globalStyles.attachmentDiv}>
                    <TouchableOpacity
                      style={globalStyles.uploadBtn}
                      onPress={selectFileDoc}
                      disabled={!!fileDoc}>
                      <Text style={{color: colors.white, fontSize: 12}}>
                        {fileDoc ? 'Attached' : 'Attach'}
                      </Text>
                    </TouchableOpacity>
                    {fileDoc && (
                      <TouchableOpacity
                        style={{alignSelf: 'center', marginLeft: 30}}
                        onPress={removeAttachment}>
                        <Text style={globalStyles.textChange}>Change</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {fileDoc && (
                  <View style={globalStyles.displayDoc}>
                    {fileDoc[0].type === 'application/pdf' ? (
                      <Pdf
                        source={{uri: fileDoc[0].uri}}
                        style={globalStyles.pdf}
                        maxScale={3}
                      />
                    ) : (
                      <Image
                        source={{uri: fileDoc[0].uri}}
                        style={globalStyles.pdf}
                      />
                    )}
                  </View>
                )}
              </BasicView>
            </View>
          )}

          <BasicView>
            <Button
              loading={uploadingDoc || loading}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>Register</ButtonText>
            </Button>
          </BasicView>

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={[globalStyles.marginTop20, globalStyles.centerView]}>
            <Text style={globalStyles.touchablePlainTextSecondary}>
              Already have an account? Login
            </Text>
          </TouchableOpacity>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
