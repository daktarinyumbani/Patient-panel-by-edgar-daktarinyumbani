import { View, Text, SafeAreaView, ScrollView, Image } from 'react-native'
import React from 'react'
import { RootStateOrAny, useSelector } from 'react-redux';
import styled from 'styled-components/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { PageContainer } from '../../components/PageContainer';
import { BasicView } from '../../components/BasicView';
import TextView from '../../components/TextView';
import { colors } from '../../utils/colors';

import Avatar from '../../components/Avatar';
import { Divider } from 'react-native-paper';
import FloatBtn from '../../components/FloatBtn';
import { globalStyles } from '../../style/global';
import Pdf from 'react-native-pdf';

const ProfileAvatarContainer = styled.View`
  align-items: center;
`;

const Profile = ({ navigation }: any) => {
    const { loading, user } = useSelector((state: RootStateOrAny) => state.user);
    React.useEffect(() => {
    }, [user]);

    return (
        <SafeAreaView>
            <ScrollView
                horizontal={false}
                contentInsetAdjustmentBehavior="automatic"
                keyboardShouldPersistTaps={'handled'}>
                <PageContainer>
                    <BasicView>
                        <ProfileAvatarContainer>
                            <Avatar
                                name={`${user.first_name} ${user.last_name}`}
                                dimensions={80}
                            />
                        </ProfileAvatarContainer>
                    </BasicView>

                    <BasicView style={{ alignItems: 'center' }}>
                        <TextView
                            fontSize={18}
                            color={colors.primaryBlue}
                            type="pageSubHeading">
                            {`${user.first_name} ${user.last_name}`}
                        </TextView>
                    </BasicView>
                    <View style={{ marginVertical: 7 }}>
                        <Divider />
                    </View>
                    <BasicView style={{ alignItems: 'center', marginBottom: 7 }}>
                        <Text style={{ fontWeight: 'bold' }}>{(user.business.business_type).charAt(0).toUpperCase() + (user.business.business_type).slice(1)} informations.</Text>
                    </BasicView>
                    <BasicView style={{
                        marginVertical: 5,
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                    }}>
                        <View style={{ flexDirection: 'row' }}>
                            <AntDesign name='user' style={{ marginRight: 5 }} color={colors.primaryBlue} size={18} />
                            <Text>{user.business.name}</Text>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <AntDesign name='phone' style={{ marginRight: 5 }} color={colors.primaryBlue} size={18} />
                            <Text>{user.business.phone}</Text>
                        </View>

                    </BasicView>
                    <BasicView style={{
                        marginVertical: 10,
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                    }}>

                        <View style={{ flexDirection: 'row' }}>
                            <AntDesign name='enviroment' style={{ marginRight: 5 }} color={colors.primaryBlue} size={18} />
                            <Text>{user.business.latitude ? user.business.address : ''}</Text>
                        </View>


                    </BasicView>

                    <BasicView style={{
                        marginVertical: 10,
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                    }}>

                        <View style={{ flexDirection: 'row' }}>
                            <AntDesign name='folderopen' style={{ marginRight: 5 }} color={colors.primaryBlue} size={18} />
                            <Text>{user.business.bio ? user.business.bio : 'No biography'}</Text>
                        </View>


                    </BasicView>


                    <BasicView style={{
                        marginVertical: 10,
                        flexDirection: 'row',
                        justifyContent: 'space-between'
                    }}>

                        <View style={{ flexDirection: 'row' }}>
                            <AntDesign name='filetext1' style={{ marginRight: 5 }} color={colors.primaryBlue} size={18} />

                            {user.business.doc_url ? (<View style={[globalStyles.displayDoc, { flex: 0, marginTop: 30 }]}>
                                {
                                    user.business.doc_url.type == 'application/pdf' ? (
                                        <Pdf source={{ uri: user.business.doc_url }} style={[globalStyles.pdf,
                                        { flex: 1 }]}
                                            maxScale={3}
                                        />
                                    ) : (
                                        <Image source={{ uri: user.business.doc_url }}
                                            style={[globalStyles.pdf, { flex: 1 }]}
                                        />
                                    )
                                }
                            </View>) : (
                                <View />
                            )}

                        </View>


                    </BasicView>

                </PageContainer>
            </ScrollView>
            <FloatBtn
                onPress={() => navigation.navigate('EditProfile', {
                    screen: 'EditProfile',
                    params: { user: user }
                })}
                iconType='ios-create-outline'
            />
        </SafeAreaView>
    )
}

export default Profile