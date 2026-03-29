import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect} from 'react';
import {ScrollView} from 'react-native';
import {PageContainer} from '../../../components/PageContainer';
import {BasicView} from '../../../components/BasicView';
import {colors} from '../../../utils/colors';
import {useAppDispatch} from '../../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
import {getUserApplications} from './insuranceSlice';
import InsuranceApplication from '../../../components/InsuranceApplication';

const Applications = () => {
  const dispatch = useAppDispatch();

  const {userApplications} = useSelector(
    (state: RootStateOrAny) => state.insurances,
  );

  const {user} = useSelector((state: RootStateOrAny) => state.user);

  // console.log('userrrr', user.id);

  useEffect(() => {
    dispatch(getUserApplications({userId: user?.id}));
  }, []);

  console.log('userid', user?.id);
  console.log('userApplications::', userApplications);

  return (
    <SafeAreaView>
      <ScrollView
        horizontal={false}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps={'handled'}>
        <PageContainer>
          <BasicView>
            <View style={styles.applicationsContainer}>
              {userApplications?.applications.map(application => (
                <InsuranceApplication application={application} />
              ))}
            </View>
          </BasicView>
        </PageContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  applicationsContainer: {
    marginVertical: 15,
  },
});
export default Applications;
