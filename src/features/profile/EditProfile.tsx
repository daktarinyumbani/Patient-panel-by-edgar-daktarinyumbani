import React, {useEffect, useRef, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import Icon from 'react-native-vector-icons/Feather';

import {useForm, Controller} from 'react-hook-form';
import {RootStateOrAny, useSelector} from 'react-redux';
import {globalStyles} from '../../style/global';
import {useTogglePasswordVisibility} from '../../hooks/useTogglePasswordVisibility';
import PhoneInput from 'react-native-phone-number-input';
import {colors} from '../../utils/colors';
import {Container} from '../../components/Container';
import {BasicView} from '../../components/BasicView';
import {TextInputField} from '../../components/TextInputField';
import {useAppDispatch} from '../../app/store';
import Button from '../../components/Button';
import {ButtonText} from '../../components/ButtonText';
import DropDownPicker from 'react-native-dropdown-picker';
import Pdf from 'react-native-pdf';
import DocumentPicker, {
  types,
  DocumentPickerResponse,
} from 'react-native-document-picker';
// import 'react-native-get-random-values';
import {firebase} from '@react-native-firebase/storage';
import RNFetchBlob from 'rn-fetch-blob';
import {PermissionsAndroid, Platform} from 'react-native';
import {userRegister} from '../auth/userSlice';
import {TextAreaInputField} from '../../components/TextAreaInputField';

const EditProfile = () => {
  const dispatch = useAppDispatch();
  const {user, loading, status} = useSelector(
    (state: RootStateOrAny) => state.user,
  );

  const {passwordVisibility, rightIcon, handlePasswordVisibility} =
    useTogglePasswordVisibility();

  const phoneInput = useRef<PhoneInput>(null);

  const [message, setMessage] = useState('');

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [fileDoc, setFileDoc] = useState<DocumentPickerResponse[] | null>(null);
  const [showUploadView, setShowUploadView] = useState(false);
  const [accountType, setAccountType] = useState<string | ''>('');
  const [uploadingDoc, setUploadingDoc] = useState<boolean>(false);
  const [bio, setBio] = useState('');

  const removeAttachment = () => {
    setFileDoc(null);
  };

  const selectFileDoc = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
      });
      setFileDoc(res);
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        setFileDoc(null);
      } else {
        Alert.alert('Unknown Error: ' + JSON.stringify(error));
        throw error;
      }
    }
  };

  const onAccountChange = (account: any) => {
    if (account !== 'patient') {
      setAccountType(account);
      setShowUploadView(true);
      setFileDoc(null);
    } else {
      setAccountType(account);
      setShowUploadView(false);
    }
  };

  const getPathForFirebaseStorage = async (uri: any) => {
    if (Platform.OS === 'ios') return uri;
    const stat = await RNFetchBlob.fs.stat(uri);
    return stat.path;
  };

  const makeid = (length: any) => {
    let result = '';
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      counter += 1;
    }
    return result;
  };

  useEffect(() => {
    if (status !== '') {
      setMessage(status);
    }
  }, [status]);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      phone: '',
      password: '',
      first_name: '',
      last_name: '',
      business_name: '',
      business_phone: '',
      bio: '',
    },
  });
  const onSubmit = async (data: any) => {
    data.account = accountType;

    if (fileDoc !== null && fileDoc.length > 0) {
      //
      console.log('file document', fileDoc);
      const fileExtension = fileDoc[0].type?.split('/').pop();
      var uuid = makeid(10);
      const fileName = `${uuid}.${fileExtension}`;
      var storageRef = firebase.storage().ref(`businesses/docs/${fileName}`);

      console.log('file docs', fileDoc[0].uri);
      const fileUri = await getPathForFirebaseStorage(fileDoc[0].uri);
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Cool Photo App Camera Permission',
            message: 'Your app needs permission.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setUploadingDoc(true);
          storageRef.putFile(fileUri).on(
            firebase.storage.TaskEvent.STATE_CHANGED,
            (snapshot: any) => {
              console.log('snapshost: ' + snapshot.state);
              if (snapshot.state === firebase.storage.TaskState.SUCCESS) {
              }
            },
            error => {
              // Handle error here if needed
            },
            () => {
              storageRef.getDownloadURL().then((downloadUrl: any) => {
                data.doc_url = downloadUrl;
                setUploadingDoc(false);
                console.log('on submit data', data);
                dispatch(userRegister(data))
                  .unwrap()
                  .then(result => {
                    // handle result here
                    // if (result.status) {
                    //   console.log('Navigate to verify');
                    //   navigation.navigate('Verify');
                    // } else {
                    //   console.log('dont navigate');
                    // }

                    console.log('result');
                    console.log(result);
                  })
                  .catch(rejectedValueOrSerializedError => {
                    // handle error here
                    console.log('error');
                    console.log(rejectedValueOrSerializedError);
                  });
              });
            },
          );
        } else {
          return false;
        }
      } catch (error) {
        console.warn(error);
        return false;
      }
    } else {
      dispatch(userRegister(data))
        .unwrap()
        .then(result => {
          console.log(result);

          // if (result.status) {
          //   console.log('Navigate to verify');
          //   navigation.navigate('Verify');
          // } else {
          //   console.log('dont navigate');
          // }
        })
        .catch(rejectedValueOrSerializedError => {
          // handle error here
          console.log('error');
          console.log(rejectedValueOrSerializedError);
        });
    }
  };

  return (
    <SafeAreaView>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <Container>
          <View
            style={{
              marginTop: 15,
            }}>
            <Text style={globalStyles.mediumHeading}>Edit Profile</Text>
          </View>
          <View>
            <BasicView style={globalStyles.centerView}>
              <Text style={globalStyles.errorMessage}>{message}</Text>
            </BasicView>

            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop10,
                ]}>
                Phone
              </Text>
              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <PhoneInput
                    ref={phoneInput}
                    defaultValue={value || user.phone.slice(4)}
                    defaultCode="TZ"
                    countryPickerProps={{
                      countryCodes: ['TZ'],
                    }}
                    layout="first"
                    // onChangeText={}
                    onChangeFormattedText={text => {
                      onChange(text);
                    }}
                    withDarkTheme
                    withShadow
                    autoFocus
                    containerStyle={globalStyles.phoneInputContainer}
                    textContainerStyle={globalStyles.phoneInputTextContainer}
                    textInputStyle={globalStyles.phoneInputField}
                    textInputProps={{
                      maxLength: 9,
                    }}
                  />
                )}
                name="phone"
              />
              {errors.phone && (
                <Text style={globalStyles.errorMessage}>
                  Phone number is required.
                </Text>
              )}
            </BasicView>

            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                First Name
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter First Name"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value || user.first_name}
                  />
                )}
                name="first_name"
              />

              {errors.first_name && (
                <Text style={globalStyles.errorMessage}>
                  First name is required
                </Text>
              )}
            </BasicView>

            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Last Name
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter Last Name"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value || user.last_name}
                  />
                )}
                name="last_name"
              />

              {errors.last_name && (
                <Text style={globalStyles.errorMessage}>
                  Last name is required
                </Text>
              )}
            </BasicView>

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
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter Business name"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value || user.business.name}
                  />
                )}
                name="business_name"
              />

              {errors.business_name && (
                <Text style={globalStyles.errorMessage}>
                  Business name is required
                </Text>
              )}
            </BasicView>

            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop10,
                ]}>
                Business Phone
              </Text>
              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <PhoneInput
                    ref={phoneInput}
                    defaultValue={value || user.business?.phone?.slice(4)}
                    defaultCode="TZ"
                    countryPickerProps={{
                      countryCodes: ['TZ'],
                    }}
                    layout="first"
                    // onChangeText={}
                    onChangeFormattedText={text => {
                      onChange(text);
                    }}
                    withDarkTheme
                    withShadow
                    autoFocus
                    containerStyle={globalStyles.phoneInputContainer}
                    textContainerStyle={globalStyles.phoneInputTextContainer}
                    textInputStyle={globalStyles.phoneInputField}
                    textInputProps={{
                      maxLength: 9,
                    }}
                  />
                )}
                name="business_phone"
              />
            </BasicView>
            <BasicView>
              <View
                style={{
                  marginTop: 20,
                }}>
                <TextAreaInputField
                  placeholder="Enter Biography here"
                  // onBlur={onBlur}
                  onChangeText={setBio}
                  value={bio || user.business.bio}
                />
              </View>
            </BasicView>

            <BasicView>
              <View style={globalStyles.uploadView}>
                <Text style={{fontSize: 12}}>
                  {!user.business.doc_url
                    ? 'Attach Authorization permit'
                    : 'File Attach'}
                </Text>
                <View style={globalStyles.attachmentDiv}>
                  <TouchableOpacity
                    style={globalStyles.uploadBtn}
                    onPress={selectFileDoc}
                    disabled={user.business.doc_url ? false : true}>
                    {!user.business.doc_url ? (
                      <View />
                    ) : (
                      <Icon
                        name={rightIcon}
                        size={20}
                        color={colors.successGreen}
                      />
                    )}

                    <Text
                      style={{
                        color: colors.white,
                        fontSize: 12,
                      }}>
                      {user.business.doc_url ? 'Attach' : 'Attached'}
                    </Text>
                  </TouchableOpacity>
                  {!user.business.doc_url ? (
                    <View />
                  ) : (
                    <TouchableOpacity
                      style={{
                        alignSelf: 'center',
                        marginLeft: 30,
                      }}
                      onPress={() => removeAttachment()}>
                      <Text style={globalStyles.textChange}>Change</Text>
                    </TouchableOpacity>
                  )}
                </View>
                {!user.business.doc_url ? (
                  <View>
                    <Text style={{color: '#f25d52'}}></Text>
                  </View>
                ) : (
                  <View />
                )}
              </View>
              {user.business.doc_url ? (
                <View style={globalStyles.displayDoc}>
                  {user.business.doc_url == 'application/pdf' ? (
                    <Pdf
                      source={{uri: user.business.doc_url}}
                      style={globalStyles.pdf}
                      maxScale={3}
                    />
                  ) : (
                    <Image
                      source={{uri: user.business.doc_url}}
                      style={globalStyles.pdf}
                    />
                  )}
                </View>
              ) : (
                <View />
              )}
            </BasicView>

            <BasicView>
              <Button
                loading={uploadingDoc || loading}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>Update</ButtonText>
              </Button>
            </BasicView>
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;
