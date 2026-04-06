import { createSlice } from "@reduxjs/toolkit"

const leaveSlice = createSlice({
  name:"leaves",
  initialState:{
    leaves:[]
  },
  reducers:{
    setLeaves:(state,action)=>{
      state.leaves = action.payload
    }
  }
})

export const {setLeaves} = leaveSlice.actions
export default leaveSlice.reducer