import { createSlice } from "@reduxjs/toolkit"


export const authSlice = createSlice({
    name: "auth",
    initialState: {
        isLoggedIn: !!localStorage.getItem("isLoggedIn"),
        user: null
    },
    reducers: {
        login: (state, action) => {
            state.isLoggedIn = true;
            state.user = action.payload
            localStorage.setItem("isLoggedIn", "true")
        },
        logout: (state, action) => {
            state.isLoggedIn = false;
            state.user = null
            localStorage.removeItem("isLoggedIn")
        }

    }
})

export const { login, logout } = authSlice.actions


export default authSlice.reducer