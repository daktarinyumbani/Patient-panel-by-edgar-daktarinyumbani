import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, { payload }) {

            //uid is the unique id of the item
            const { product_id } = payload;

            console.log('payloaddd', payload)

            const find = state.find((item) => item.product_id === product_id);

            if (find) {
                return state.map((item) =>
                    item.product_id === product_id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                        }
                        : item
                );
            } else {
                state.push({
                    ...payload,
                    quantity: 1,
                });
            }
        },
        increment(state, { payload }) {
            return state.map((item) =>
                item.product_id === payload
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                    }
                    : item
            );
        },
        decrement(state, { payload }) {

            return state.map((item) =>
                item.product_id === payload
                    ? {
                        ...item,
                        quantity: item.quantity - 1,
                    }
                    : item
            );
        },
        removeItem: (state, action) => {
            const itemId = action.payload;
            return state.filter((item) => item.product_id !== itemId);
        },
        clear(state) {
            return [];
        },
    },
});

export const { addToCart, increment, decrement, removeItem, clear } =
    cartSlice.actions;
//const cartReducer = ;

export default cartSlice.reducer;