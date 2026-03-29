import {View, Text, ScrollView, StyleSheet, Alert} from 'react-native';
import {ToastAndroid, RefreshControl} from 'react-native';
// import React from 'react';
import React, {useEffect, useState} from 'react';
import {globalStyles} from '../../../style/global';
import {useAppDispatch} from '../../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
import {SafeAreaView} from 'react-native';
import {PageContainer} from '../../../components/PageContainer';
import {Container} from '../../../components/Container';
import {BasicView} from '../../../components/BasicView';
import TextView from '../../../components/TextView';
import {TextInputField} from '../../../components/TextInputField';
import DropDownPicker from 'react-native-dropdown-picker';
import {colors} from '../../../utils/colors';
import {Controller, useForm} from 'react-hook-form';
import Button from '../../../components/Button';
import {ButtonText} from '../../../components/ButtonText';

import {createApplication} from '../InsuranceSlice';

import InsuranceApplication from '../../../components/InsuranceApplication';

const AvailableBenefits = [
  {label: 'Doctor at home', value: 'Doctor at home'},
  {label: 'visit to any hospita', value: 'visit to any hospita'},
  {label: 'Appointment ', value: 'Appointment '},
];

const NewApplication = () => {
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState([]);
  const [items, setItems] = useState(AvailableBenefits);
  const [benefit, setBenefit] = useState<string>();

  const renderSelectedBenefits = (
    selectedBenefits: (
      | boolean
      | React.ReactChild
      | React.ReactFragment
      | React.ReactPortal
      | null
      | undefined
    )[],
  ) => {
    return selectedBenefits.map(
      (
        benefit:
          | boolean
          | React.ReactChild
          | React.ReactFragment
          | React.ReactPortal
          | null
          | undefined,
        index: React.Key | null | undefined,
      ) => <Text key={index}>{benefit}</Text>,
    );
  };

  const dispatch = useAppDispatch();

  const {userApplications} = useSelector(
    (state: RootStateOrAny) => state.insurances,
  );

  const {user} = useSelector((state: RootStateOrAny) => state.user);

  const [modalData, setModalData] = useState([]);
  const [message, setMessage] = useState('');

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      name: '',
      others: '',
      price: '',
      benefits: '',
    },
  });

  const onSubmit = async (data: any) => {
    data.product_id = value;

    // if (user) {
    //   console.log(data);
    //   Alert.alert(JSON.stringify(data));
    //   Alert.alert('Package saved successfully!');
    // }

    if (user) {
      data.id = 56;
      // data.id = user.business.id;
      data.provider = user.business.id;
      data.benefits = benefit;

      try {
        // Alert.alert(JSON.stringify(data));
        const response = await createApplication(data);
        console.log(response);
        if (response.ok) {
          Alert.alert('Package saved successfully!');
          // Alert.alert(JSON.stringify(response));
        }
        return response;
      } catch (error: any) {
        console.log(error);
        Alert.alert(JSON.stringify(error));
        console.log(JSON.stringify(error));
      }
    }
  };

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <Container>
          <View style={globalStyles.centerView}></View>
          <View>
            <Text style={globalStyles.mediumHeading}>Add Package</Text>
          </View>
          <View>
            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Name of the package.
              </Text>
              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter The name of the package"
                    keyboardType="default"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="name"
              />
              {errors.name && (
                <Text style={globalStyles.errorMessage}>name is required</Text>
              )}
            </BasicView>

            <BasicView>
              <View style={{marginVertical: 20}}>
                <Text style={{marginTop: 20}}>Selected Benefits:</Text>
                {renderSelectedBenefits(selectedBenefits)}
              </View>

              <Controller
                control={control}
                name="benefits"
                rules={{
                  maxLength: 225,
                  required: true,
                }}
                render={({field}) => (
                  <DropDownPicker
                    open={open}
                    value={field.value}
                    items={items}
                    setOpen={setOpen}
                    setValue={field.onChange}
                    setItems={setItems}
                    onChangeValue={() => {
                      setSelectedBenefits([field.value]),
                        setBenefit(field.value);
                    }}
                  />
                )}
              />
              {errors.benefits && (
                <Text style={globalStyles.errorMessage}>
                  benefit is required
                </Text>
              )}
            </BasicView>

            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Other benefits.
              </Text>
              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter other benefits"
                    keyboardType="default"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="others"
              />
              {errors.others && (
                <Text style={globalStyles.errorMessage}>
                  other package name is required
                </Text>
              )}
            </BasicView>
            <BasicView>
              <Text
                style={[
                  globalStyles.inputFieldTitle,
                  globalStyles.marginTop20,
                ]}>
                Amount price
              </Text>

              <Controller
                control={control}
                rules={{
                  maxLength: 12,
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInputField
                    placeholder="Enter amount price of the package"
                    keyboardType="numeric"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
                name="price"
              />

              {errors.price && (
                <Text style={globalStyles.errorMessage}>
                  Amount price is required
                </Text>
              )}
            </BasicView>

            <BasicView>
              <Button
                // loading={userApplications}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>Add Package</ButtonText>
              </Button>
            </BasicView>
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  applicationsContainer: {
    marginVertical: 15,
  },
});

export default NewApplication;

// import React, {useState} from 'react';
// import {View, Text, ScrollView, StyleSheet, SafeAreaView} from 'react-native';
// const [open, setOpen] = useState(false); // State to control dropdown open/close
// import {Controller, useForm} from 'react-hook-form';
// import DropDownPicker from 'react-native-dropdown-picker';
// import Button from '../../../components/Button';
// import {ButtonText} from '../../../components/ButtonText';
// import {TextInputField} from '../../../components/TextInputField';

// type FormData = {
//   package_name: string;
//   other: string;
//   amount_price: string;
// };

// const AvailableBenefits: string[] = [
//   'Appointment, Home Visitc',
//   'Home Visit, Clonic disease',
//   'Special Care',
//   'Frequent Attendance',
// ];

// const NewApplication: React.FC = () => {
//   const {
//     control,
//     handleSubmit,
//     formState: {errors},
//   } = useForm<FormData>({
//     defaultValues: {
//       package_name: '',
//       other: '',
//       amount_price: '',
//     },
//   });
//   const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]); // State to store selected benefits

//   const onSubmit = async (data: FormData) => {
//     // Combine form data with selected benefits
//     const postData = {
//       ...data,
//       selectedBenefits,
//     };
//     console.log(postData);
//     // Post data to the endpoint
//     try {
//       const response = await fetch(
//         'http://localhost:8000/api/v1/service-providers/package-info',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(postData),
//         },
//       );
//       // Handle response
//       if (response.ok) {
//         // Data successfully posted
//         console.log('Data posted successfully');
//       } else {
//         // Error posting data
//         console.error('Error posting data:', response.statusText);
//       }
//     } catch (error: any) {
//       // Handle network errors
//       console.error('Network error:', error.message);
//     }
//   };

//   return (
//     <SafeAreaView>
//       <ScrollView contentInsetAdjustmentBehavior="automatic">
//         <View>
//           <Text>Add Package</Text>
//           <TextInputField
//             control={control}
//             name="package_name"
//             placeholder="Enter The name of the package"
//             rules={{required: true}}
//             errorMessage={errors.package_name && 'Name is required'}
//           />
//           <View style={{marginVertical: 20}}>
//             <Text>Selected Benefits:</Text>
//             {selectedBenefits.map((benefit, index) => (
//               <Text key={index}>{benefit}</Text>
//             ))}
//           </View>

//           {/* <DropDownPicker
//             placeholder="Select Benefit"
//             items={AvailableBenefits.map(benefit => ({
//               label: benefit,
//               value: benefit,
//             }))}
//             onChangeItem={item =>
//               setSelectedBenefits([...selectedBenefits, item.value])
//             }
//           /> */}

//           <DropDownPicker
//             open={open} // Set open state of the dropdown
//             setOpen={setOpen} // Set open state of the dropdown
//             placeholder="Select Benefit"
//             items={AvailableBenefits.map(benefit => ({
//               label: benefit,
//               value: benefit,
//             }))}
//             onChangeItem={item =>
//               setSelectedBenefits([...selectedBenefits, item.value])
//             }
//           />

//           <TextInputField
//             control={control}
//             name="other"
//             placeholder="Enter other benefits"
//             rules={{required: true}}
//             errorMessage={errors.other && 'Other package name is required'}
//           />
//           <TextInputField
//             control={control}
//             name="amount_price"
//             placeholder="Enter amount price of the package"
//             keyboardType="numeric"
//             rules={{required: true}}
//             errorMessage={errors.amount_price && 'Amount price is required'}
//           />
//           <Button onPress={handleSubmit(onSubmit)}>
//             <ButtonText>Add Package</ButtonText>
//           </Button>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default NewApplication;
