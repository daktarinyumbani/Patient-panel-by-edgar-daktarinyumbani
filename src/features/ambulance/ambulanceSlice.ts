import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {authHeader} from '../../utils/auth-header';
import {API_URL} from '../../utils/config';

/* ---------------- TYPES ---------------- */

export interface AmbulanceRequestDTO {
  ambulance_id: string;
}

interface SearchAmbulanceNearbyDTO {
  latitude: number | string;
  longitude: number | string;
  type: string;
}

export interface Ambulance {
  id: string;
  company_name: string;
  type: string;
  available: boolean;
  address: string;
  cost: number;
  bio: string;
  reviews?: any[];
}

interface AmbulanceState {
  ambulances: Ambulance[];
  ambulance: Ambulance | null;
  requests: any[];
  request: any | null;
  loading: boolean;
  error: string | null;
}

/* ---------------- INITIAL STATE ---------------- */

const initialState: AmbulanceState = {
  ambulances: [],
  ambulance: null,
  requests: [],
  request: null,
  loading: false,
  error: null,
};

/* ---------------- THUNKS ---------------- */

// GET SINGLE AMBULANCE
export const getAmbulance = createAsyncThunk(
  'ambulance/getAmbulance',
  async ({id}: {id: string}, {rejectWithValue}) => {
    try {
      const header = await authHeader();

      console.log('🚑 Fetching ambulance:', id);

      const res = await fetch(`${API_URL}/ambulances/${id}`, {
        method: 'GET',
        headers: header,
      });

      const json = await res.json();

      if (!res.ok) {
        return rejectWithValue(json);
      }

      return json;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// SEARCH AMBULANCES
export const searchAmbulanceNearby = createAsyncThunk(
  'ambulance/searchNearby',
  async (data: SearchAmbulanceNearbyDTO, {rejectWithValue}) => {
    try {
      const header = await authHeader();

      const res = await fetch(`${API_URL}/ambulances/search-nearby`, {
        method: 'POST',
        headers: {
          ...header,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        return rejectWithValue(json);
      }

      return json;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// GET ALL AMBULANCE REQUESTS
export const getAmbulanceRequests = createAsyncThunk(
  'ambulance/getAmbulanceRequests',
  async (_, {rejectWithValue}) => {
    try {
      const header = await authHeader();

      console.log('🚑 Fetching ambulance requests');

      const res = await fetch(`${API_URL}/ambulance-requests`, {
        method: 'GET',
        headers: header,
      });

      const json = await res.json();

      if (!res.ok) {
        return rejectWithValue(json);
      }

      return json;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// GET SINGLE REQUEST
export const getAmbulanceRequest = createAsyncThunk(
  'ambulance/getAmbulanceRequest',
  async ({id}: {id: string}, {rejectWithValue}) => {
    try {
      const header = await authHeader();

      const res = await fetch(`${API_URL}/ambulance-requests/${id}`, {
        method: 'GET',
        headers: header,
      });

      const json = await res.json();

      if (!res.ok) {
        return rejectWithValue(json);
      }

      return json;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// SEND AMBULANCE REQUEST
export const postAmbulanceRequest = createAsyncThunk(
  'ambulance/postAmbulanceRequest',
  async (data: AmbulanceRequestDTO, {rejectWithValue}) => {
    try {
      const header = await authHeader();

      console.log('🚑 Sending request:', data);

      const res = await fetch(`${API_URL}/ambulance-requests`, {
        method: 'POST',
        headers: {
          ...header,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        return rejectWithValue(json);
      }

      return json;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

/* ---------------- SLICE ---------------- */

const ambulanceSlice = createSlice({
  name: 'ambulance',
  initialState,
  reducers: {
    clearAmbulance(state) {
      state.ambulance = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    /* ---------- GET AMBULANCE ---------- */

    builder.addCase(getAmbulance.pending, state => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(getAmbulance.fulfilled, (state, action) => {
      const payload = action.payload;

      state.ambulance = payload?.data?.ambulance ?? payload?.data ?? null;

      state.loading = false;
    });

    builder.addCase(getAmbulance.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch ambulance';
    });

    /* ---------- SEARCH AMBULANCES ---------- */

    builder.addCase(searchAmbulanceNearby.pending, state => {
      state.loading = true;
      state.ambulances = [];
    });

    builder.addCase(searchAmbulanceNearby.fulfilled, (state, action) => {
      const payload = action.payload;

      state.ambulances = payload?.data?.ambulances ?? payload?.ambulances ?? [];

      state.loading = false;
    });

    builder.addCase(searchAmbulanceNearby.rejected, state => {
      state.loading = false;
    });

    /* ---------- GET REQUESTS ---------- */

    builder.addCase(getAmbulanceRequests.pending, state => {
      state.loading = true;
      state.requests = [];
    });

    builder.addCase(getAmbulanceRequests.fulfilled, (state, action) => {
      const payload = action.payload;

      state.requests = payload?.data?.requests ?? payload?.data ?? [];

      state.loading = false;
    });

    builder.addCase(getAmbulanceRequests.rejected, state => {
      state.loading = false;
    });

    /* ---------- GET SINGLE REQUEST ---------- */

    builder.addCase(getAmbulanceRequest.pending, state => {
      state.loading = true;
      state.request = null;
    });

    builder.addCase(getAmbulanceRequest.fulfilled, (state, action) => {
      const payload = action.payload;

      state.request = payload?.data?.request ?? payload?.data ?? null;

      state.loading = false;
    });

    builder.addCase(getAmbulanceRequest.rejected, state => {
      state.loading = false;
    });

    /* ---------- POST REQUEST ---------- */

    builder.addCase(postAmbulanceRequest.pending, state => {
      state.loading = true;
    });

    builder.addCase(postAmbulanceRequest.fulfilled, state => {
      state.loading = false;
    });

    builder.addCase(postAmbulanceRequest.rejected, state => {
      state.loading = false;
    });
  },
});

export const {clearAmbulance} = ambulanceSlice.actions;

export default ambulanceSlice.reducer;
