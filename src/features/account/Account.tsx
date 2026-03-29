import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {RootStateOrAny, useSelector} from 'react-redux';
import styled from 'styled-components/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import {PageContainer} from '../../components/PageContainer';
import {BasicView} from '../../components/BasicView';
import TextView from '../../components/TextView';
import {colors} from '../../utils/colors';

import Avatar from '../../components/Avatar';

const ProfileAvatarContainer = styled.View`
  align-items: center;
`;

function Account({navigation, route}: any) {
  const {loading, user} = useSelector((state: RootStateOrAny) => state.user);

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
                dimensions={120}
              />
            </ProfileAvatarContainer>
          </BasicView>

          <BasicView style={{alignItems: 'center'}}>
            <TextView
              fontSize={32}
              color={colors.primaryBlue}
              type="pageSubHeading">
              {`${user.first_name} ${user.last_name}`}
            </TextView>

            <TextView fontSize={26} color={colors.darkGrey} type="tabHeading">
              <FontAwesome5
                name="map-marker-alt"
                color={colors.darkGrey}
                size={30}
              />
              {user.location ? user.location?.address : ''}
            </TextView>
          </BasicView>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Account;
