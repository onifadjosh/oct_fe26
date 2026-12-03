import { createSlice } from "@reduxjs/toolkit";

export const appSlice = createSlice({
    name:"appSlice",
    initialState:{
        firstname:"Joshua",
        lastname:"",
        friends:["kola", "ade", "Bola", "Tayo"],
        count:10
        
    },

    reducers:{
        increaseCount:(state)=>{
            state.count++
        },

        increaseCountBy:(state, actions)=>{
            state.count= state.count+actions.payload
        }
    }
})

export default appSlice.reducer
export const {increaseCount, increaseCountBy} = appSlice.actions