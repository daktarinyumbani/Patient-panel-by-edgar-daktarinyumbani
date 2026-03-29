import React from 'react';
import {View, ActivityIndicator, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {persistStore} from 'redux-persist';
import SplashScreen from 'react-native-splash-screen';
import {MenuProvider} from 'react-native-popup-menu';

import store from './src/app/store';
import Navigation from './src/navigation';
import {navigationRef} from './src/navigation/RootNavigation';

const persistor = persistStore(store);

// Simple splash placeholder while Redux rehydrates
const SplashPlaceholder = () => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color="#0000ff" />
  </View>
);

const App = () => {
  return (
    <MenuProvider>
      <Provider store={store}>
        <PersistGate
          loading={<SplashPlaceholder />}
          persistor={persistor}
          onBeforeLift={() => SplashScreen.hide()}>
          <NavigationContainer ref={navigationRef}>
            <Navigation />
          </NavigationContainer>
        </PersistGate>
      </Provider>
    </MenuProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});
