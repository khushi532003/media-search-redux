import { configureStore } from "@reduxjs/toolkit";
import searchSliceReducer from "./slices/SearchSlice";
import collectionSliceReducer from "./slices/CollectionSlice";

export const store = configureStore({
    reducer:{
        search : searchSliceReducer,
        collection : collectionSliceReducer
    } 
})