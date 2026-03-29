// import {View, Text, ScrollView, StyleSheet, Picker} from 'react-native';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import {Picker} from '@react-native-picker/picker';

import React, {useState, useEffect} from 'react';
import {useAppDispatch} from '../../../app/store';
import {RootStateOrAny, useSelector} from 'react-redux';
// import {SafeAreaView} from 'react-native';
import {PageContainer} from '../../../components/PageContainer';
import {BasicView} from '../../../components/BasicView';
import InsuranceApplication from '../../../components/InsuranceApplication';

interface InsuranceApplicationItem {
  id: number;
  name: string;
  package: string;
  amount: string;
  status: string;
}

const Verification = () => {
  const dispatch = useAppDispatch();

  const {userApplications} = useSelector(
    (state: RootStateOrAny) => state.insurances,
  );

  const {user} = useSelector((state: RootStateOrAny) => state.user);

  const sampleData: InsuranceApplicationItem[] = [
    {
      id: 1,
      name: 'John Doe',
      package: 'Gold',
      amount: '10,000',
      status: 'Pending',
    },
    {
      id: 2,
      name: 'Jane Smith',
      package: 'Silver',
      amount: '50,000',
      status: 'Verified',
    },
    // Add more sample data as needed
  ];

  const [data, setData] = useState(sampleData);

  // const [data, setData] = useState([]); // State to store data from the backend
  const [selectedStatus, setSelectedStatus] = useState(''); // State to store selected status

  // Function to fetch data from the backend
  const fetchData = async () => {
    // Perform fetch request to fetch data from the backend
    // Replace the placeholder URL with your actual backend API endpoint
    const response = await fetch('https://your-backend-api.com/data');
    const jsonData = await response.json();
  };

  // Function to render each item in the FlatList
  const renderItem = ({item}: {item: InsuranceApplicationItem}) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemText}>{item.package}</Text>
      <Text style={styles.itemText}>{item.amount}</Text>
      <Text
        style={[
          styles.itemText,
          {color: item.status === 'Verified' ? 'green' : 'red'},
        ]}>
        {item.status}
      </Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Insurance Applications</Text>
      <View style={styles.tableHeader}>
        <Text style={styles.headerText}>Name</Text>
        <Text style={styles.headerText}>Package</Text>
        <Text style={styles.headerText}>Amount</Text>
        <Text style={styles.headerText}>Status</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 10,
  },
  itemName: {
    flex: 2,
    fontWeight: 'bold',
  },
  itemText: {
    flex: 1,
    textAlign: 'center',
  },
});

export default Verification;
