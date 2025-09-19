import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import usersReducer from "./slices/usersSlice";
import modalReducer from "./slices/modalSlice"


export const store = configureStore({
    reducer: {
        auth: authReducer,
        users: usersReducer,
        modal: modalReducer
    }
})