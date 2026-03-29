import { View, Text, SafeAreaView, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { PageContainer } from '../../components/PageContainer'
import { globalStyles } from '../../style/global'
import { BasicView } from '../../components/BasicView'
import { Controller, useForm } from 'react-hook-form'
import { TextInputField } from '../../components/TextInputField'
import OrderSummary from '../../components/OrderSummary'
import { colors } from '../../utils/colors'
import DatePicker from 'react-native-date-picker'
import DropDownPicker from 'react-native-dropdown-picker'
import Button from '../../components/Button'
import { ButtonText } from '../../components/ButtonText'
import { RootStateOrAny, useSelector } from 'react-redux'

const DeliveryInfo = ({ navigation }: any) => {

    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)
    const [openDropDown, setDropDown] = useState(false)
    const [value, setValue] = useState(null)
    const [isPressedBtn, setIsPressedBtn] = useState(false);
    const [items, setItems] = useState([
        { label: "Delivery", value: "office" },
        { label: "Pick up from seller", value: "user" }
    ]);


    const { user, loading: loadingUser } = useSelector((state: RootStateOrAny) => state.user);


    DropDownPicker.setListMode("SCROLLVIEW")
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            delivery_instructions: '',
            address: ''
        },
    });


    const getdate = (date: any) => {

        let day = date.getDate();
        let month = date.getMonth();
        let year = date.getFullYear();
        if (day < 10) {
            let day: string = '0' + day;
        }

        if (month < 10) {
            month = `0${month}`;
        }

        return `${day}/${month}/${year}`;

    }

    const getTime = (date: any) => {

        return date.toLocaleTimeString('en-US')
    }

    const goToPayment = (data: any) => {


        setIsPressedBtn(!isPressedBtn);
        if (date == null || value == null) {

        } else {
            const newData = {
                userName: `${user.first_name} ${user.last_name}`,
                phoneNumber: user.phone,
                deliveryAddress: user?.delivery_address?.address,
                deliveryInstruction: data.delivery_instructions,
                deliveryMethod: value,
                day: date,
                user_id: user.id
            }

            navigation.navigate('PaymentScreen', {
                data: newData
            })

        }

    }


    return (
        <SafeAreaView>
            <ScrollView
                horizontal={false}
                contentInsetAdjustmentBehavior="automatic"
                keyboardShouldPersistTaps={'handled'}
            >
                <PageContainer>
                    <BasicView>
                        <OrderSummary />
                    </BasicView>
                    <BasicView>
                        <Text style={[globalStyles.mediumHeading, { fontSize: 21 }]}>Delivery informations</Text>
                    </BasicView>
                    <BasicView>
                        <Text
                            style={[
                                globalStyles.inputFieldTitle,
                                globalStyles.marginTop20,
                            ]}>Name:</Text>
                        <TextInput
                            value={`${user.first_name} ${user.last_name}`}
                            editable={false}
                        />
                    </BasicView>
                    <BasicView>
                        <Text
                            style={[
                                globalStyles.inputFieldTitle,
                                globalStyles.marginTop20,
                            ]}>Phone:</Text>
                        <TextInput
                            value={user.phone}
                            editable={false}
                        />
                    </BasicView>
                    <BasicView>
                        <DropDownPicker
                            placeholder="Choose delivery"
                            open={openDropDown}
                            value={value}
                            items={items}
                            setOpen={setDropDown}
                            setValue={setValue}
                            setItems={setItems}
                        />
                        {value == null && isPressedBtn ? (<Text style={{ color: 'red' }}>Please, choose delivery location.</Text>) : (<View />)}
                    </BasicView>
                    {
                        value == 'office' ? (
                            <Controller
                                control={control}
                                rules={{
                                    maxLength: 150,
                                    required: true,
                                }}
                                render={({ field: { onChange, onBlur, value } }) => (
                                    <TextInputField
                                        placeholder="Address"
                                        onBlur={onBlur}
                                        onChangeText={onChange}
                                        value={value}
                                    />
                                )}
                                name="address"
                            />

                        ) : (<View />)
                    }

                    <BasicView>
                        <Text
                            style={[
                                globalStyles.inputFieldTitle,
                                globalStyles.marginTop20,
                            ]}>
                            Delivery instructions.
                        </Text>

                        <Controller
                            control={control}
                            rules={{
                                maxLength: 150,
                                required: true,
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInputField
                                    placeholder="Delivery instructions"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                            name="delivery_instructions"
                        />

                        {errors.delivery_instructions && (
                            <Text style={globalStyles.errorMessage}>
                                Delivery instructions is required
                            </Text>
                        )}
                    </BasicView>
                    <BasicView>
                        <Text
                            style={[
                                globalStyles.inputFieldTitle,
                                globalStyles.marginTop20,
                            ]}>Choose delivery time</Text>

                        <TouchableOpacity style={styles.btnChange}
                            onPress={() => setOpen(true)}
                        >
                            <Text style={styles.textChange}>{date == null ? 'Choose' : 'Change'}</Text>
                        </TouchableOpacity>
                        <DatePicker
                            minimumDate={new Date()}
                            modal
                            open={open}
                            date={date}
                            onConfirm={(date) => {
                                setOpen(false)
                                setDate(date)
                            }}
                            onCancel={() => {
                                setOpen(false)
                            }}
                        />
                    </BasicView>
                    {
                        date !== null ? (
                            <BasicView style={{ flexDirection: 'row', marginTop: 20, justifyContent: 'center' }}>
                                <Text style={{ marginRight: 20 }}>{getdate(date)}</Text>
                                <Text>{getTime(date)}</Text>
                            </BasicView>

                        )
                            : (<View />)
                    }
                    <BasicView>
                        <View style={{ marginVertical: "7%" }}>
                            <Button onPress={handleSubmit(goToPayment)}>
                                <ButtonText>Payment</ButtonText>
                            </Button>
                        </View>
                    </BasicView>
                </PageContainer>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    btnChange: {
        backgroundColor: colors.primaryBlue,
        padding: 5,
        borderRadius: 20,
        marginTop: 15,
        width: '35%',
        alignItems: 'center',

    },
    textChange: {
        color: colors.white,
        fontSize: 14
    },
})

export default DeliveryInfo