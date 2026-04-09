import { createSlice } from "@reduxjs/toolkit";
 

const initialState: any = {
  value: [],
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
     categoryData:(state,action)=>{
      state.value = action.payload;  
     }
  },
});


export default counterSlice.reducer;

export const { categoryData } = counterSlice.actions;