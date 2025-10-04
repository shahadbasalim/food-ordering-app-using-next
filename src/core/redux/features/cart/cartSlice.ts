import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../../store";

const initialState = {
    items: [],
};
export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {},
});

export const {} = cartSlice.actions;
export default cartSlice.reducer;
export const selectCartItems = (state: RootState) => state.cart.items;  
