import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authHeader } from '../../utils/auth-header';
import { API_URL } from '../../utils/config';

interface orderAction {
    order_id: number,
    user_type: string
}

interface placeOrder {
    user_id: number,
    order: {},
    deliveryAddress: string,
    phoneNumber: number,
    deliveryMethod: number,
    deliveryInstruction: string,
    day: string

}

export interface OrderRatingDTO {
    order_id: string;
    rating: string;
    comment: string;
}


export const getOrders = createAsyncThunk(
    'orders/getOrders',
    async ({ businessId, userType, orderType, userId }: any) => {

        let header: any = await authHeader();
        const response = await fetch(`${API_URL}/orders?` + new URLSearchParams({
            business_id: businessId,
            user_type: userType,
            order_type: orderType,
            user_id: userId
        }), {
            method: 'GET',
            headers: header,

        });
        return (await response.json()) as any;
    },
);


export const getPastOrders = createAsyncThunk(
    'orders/getPastOrders',
    async ({ businessId, userType, orderType, userId }: any) => {

        let header: any = await authHeader();
        const response = await fetch(`${API_URL}/orders?` + new URLSearchParams({
            business_id: businessId,
            user_type: userType,
            order_type: orderType,
            user_id: userId
        }), {
            method: 'GET',
            headers: header,

        });
        return (await response.json()) as any;
    },
);

export const getNewOrders = createAsyncThunk(
    'orders/getNewOrders',
    async ({ businessId, userType, orderType, userId }: any) => {

        let header: any = await authHeader();
        const response = await fetch(`${API_URL}/orders?` + new URLSearchParams({
            business_id: businessId,
            user_type: userType,
            order_type: orderType,
            user_id: userId
        }), {
            method: 'GET',
            headers: header,

        });
        return (await response.json()) as any;
    },
);


export const orderAction = createAsyncThunk(
    'orders/orderAction',
    async (data: orderAction) => {
        let header: any = await authHeader();
        const response = await fetch(`${API_URL}/orders/order_actions/${data.order_id}`, {
            method: 'POST',
            headers: header,
            body: JSON.stringify(data),
        });
        return (await response.json() as orderAction)
    },
);


export const placeOrder = createAsyncThunk(
    'orders/placeOrder',
    async (data: placeOrder) => {
        let header: any = await authHeader();
        const response = await fetch(`${API_URL}/orders/place_order/${data.user_id}`, {
            method: 'POST',
            headers: header,
            body: JSON.stringify(data),
        });
        return (await response.json() as placeOrder)
    },
);

export const postRating = createAsyncThunk(
    'orderRequest/postRating',
    async (data: OrderRatingDTO) => {
        let header: any = await authHeader();
        const response = await fetch(
            `${API_URL}/orders/review/${data.order_id}`,
            {
                method: 'POST',
                headers: header,
                body: JSON.stringify(data),
            },
        );
        return (await response.json()) as any;
    },
);

const OrdersSlice = createSlice({

    name: 'orders',
    initialState: {
        orders: [],
        pastOrders: [],
        newOrders: [],
        loading: false,
    },
    reducers: {
        clearMessage(state: any) {
            state.status = null;
        },
    },
    extraReducers: builder => {

        builder.addCase(getOrders.pending, state => {
            console.log('Pending');
            state.loading = true;
        });

        builder.addCase(getOrders.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);

            if (action.payload.status) {
                state.orders = action.payload.data;
            }
            state.loading = false;
        });
        builder.addCase(getOrders.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            state.loading = false;
        });

        builder.addCase(getPastOrders.pending, state => {
            console.log('Pending');
            state.loading = true;
        });

        builder.addCase(getPastOrders.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);

            if (action.payload.status) {
                state.pastOrders = action.payload.data;
            }
            state.loading = false;
        });
        builder.addCase(getPastOrders.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            state.loading = false;
        });

        builder.addCase(getNewOrders.pending, state => {
            console.log('Pending');
            state.loading = true;
        });

        builder.addCase(getNewOrders.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);

            if (action.payload.status) {
                state.newOrders = action.payload.data;
            }
            state.loading = false;
        });
        builder.addCase(getNewOrders.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            state.loading = false;
        });


        builder.addCase(postRating.pending, state => {
            console.log('Pending');
            state.loading = true;
        });
        builder.addCase(postRating.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);
            state.loading = false;
        });
        builder.addCase(postRating.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            //   updateStatus(state, 'Something went wrong, please try again later');
            state.loading = false;
        });


        //orderAction 

        builder.addCase(orderAction.pending, state => {
            console.log('Pending');
            state.loading = true;
        });

        builder.addCase(orderAction.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);

            if (action.payload.status) {
                state.orders.map(item => {
                    if (item.id == action.payload.data.id) {
                        if (action.payload.data.order_status == 'Accepted') {
                            item.order_status = action.payload.data.order_status
                        } else {
                            state.orders.filter((item) => item.id !== action.payload.data.id)
                            state.pastOrders = [action.payload.data, ...state.pastOrders];
                        }
                    } else {
                        return item
                    }
                })
            }
            state.loading = false;
        });
        builder.addCase(orderAction.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            state.loading = false;
        });


        //place order
        builder.addCase(placeOrder.pending, state => {
            console.log('Pending');
            state.loading = true;
        });

        builder.addCase(placeOrder.fulfilled, (state, action) => {
            console.log('Fulfilled case');
            console.log(action.payload);

            if (action.payload.status) {
                state.orders = [action.payload.data, ...state.orders];
                state.newOrders = [action.payload.data, ...state.newOrders];

            }
            state.loading = false;
        });
        builder.addCase(placeOrder.rejected, (state, action) => {
            console.log('Rejected');
            console.log(action.error);
            state.loading = false;
        });

    }

})

export const { clearMessage } = OrdersSlice.actions;

export default OrdersSlice.reducer;