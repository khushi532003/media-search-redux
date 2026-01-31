import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
    items : JSON.parse(localStorage.getItem('collection')) || []
}

export const collectionSlice = createSlice({
    name: 'collection',
    initialState,
    reducers:{
        addCollection : (state, action)=>{
            const alreadyExists = state.items.find(
                items => items.id === action.payload.id
            )
           if(!alreadyExists){
             state.items.push(action.payload);
            localStorage.setItem('collection', JSON.stringify(state.items));
           }
        },
        removeCollection: (state, action)=>{
            state.items = state.items.filter(
                item => item.id !== action.payload.id
            )
            localStorage.setItem('collection', JSON.stringify(state.items));
        },
        clearCollection: (state)=>{
            state.items = [];
            localStorage.removeItem('collection');
        },
        addedToast: ()=>{
            toast.success("Added to Collection");
        },
        removedToast: ()=>{
            toast.error("Removed from Collection");
        },
    }
})

export const { addCollection, removeCollection, clearCollection, addedToast, removedToast} = collectionSlice.actions;
export default collectionSlice.reducer;