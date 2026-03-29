import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {useDispatch} from 'react-redux';
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Slices
import userReducer from '../features/auth/userSlice';
import servicesReducer from '../features/services/servicesSlice';
import serviceProvidersReducer from '../features/services/serviceProvidersSlice';
import serviceRequestReducer from '../features/consultations/serviceRequestSlice';
import ambulanceReducer from '../features/ambulance/ambulanceSlice';
import blogReducer from '../features/blog/blogSlice';
import businessesReducer from '../features/businesses/businessesSlice';
import pharmReducer from '../features/pharmInsuarance/pharmSlice';
import cartReducer from '../features/cart/cartSlice';
import productReducer from '../features/products/ProductSlice';
import ordersReducer from '../features/orders/OrdersSlice';
import insuranceReducer from '../features/pharmInsuarance/insurance/insuranceSlice';

// Combine all reducers
const rootReducer = combineReducers({
  user: userReducer,
  services: servicesReducer,
  serviceProviders: serviceProvidersReducer,
  serviceRequests: serviceRequestReducer, // ✅ matches selector
  ambulance: ambulanceReducer,
  blog: blogReducer,
  businesses: businessesReducer,
  pharmInsurance: pharmReducer,
  cart: cartReducer,
  products: productReducer,
  orders: ordersReducer,
  insurances: insuranceReducer,
});

// Persist config
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['user', 'services', 'serviceRequests'], // optional: only persist needed slices
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      immutableCheck: false,
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// TypeScript types
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

// Typed dispatch hook
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
