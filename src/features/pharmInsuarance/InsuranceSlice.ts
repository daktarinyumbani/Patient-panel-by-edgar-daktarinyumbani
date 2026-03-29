// import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
// import {authHeader} from '../../utils/auth-header';
// import {API_URL} from '../../utils/config';
import {createAsyncThunk} from '@reduxjs/toolkit';
import {SITE_URL} from '../../utils/config';
import {authHeader} from '../../utils/auth-header';
import {Alert} from 'react-native';

interface ApplicationData {
  id: string;
  name: string;
  benefits: string;
  others: string;
  price: number;
}

// export const createApplication = createAsyncThunk(
//   'service-providers/package-info',
//   async (data: ApplicationData, thunkAPI) => {
//     let header: any = await authHeader();

//     try {
//       const response = await fetch(
//         `${SITE_URL}/service-providers/package-info`,
//         {
//           method: 'POST',
//           headers: header,
//           body: JSON.stringify(data),
//         },
//       );

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message);
//       }

//       const responseData = await response.json();

//       return (await responseData.json()) as any;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue({error: error.message});
//     }
//   },
// );

export const createApplication = async (data: ApplicationData) => {
  const token = '2|PNQcZ6H3wMJilKdAQsM96T5UiHjh1Dz9mmHWzGhg';
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  try {
    const response = await fetch(`${SITE_URL}/package-info`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.log(errorData);
      throw new Error(errorData.message);
    }

    return response;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
