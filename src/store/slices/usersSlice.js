import { createSlice } from "@reduxjs/toolkit";
import axios from "axios"



const users = [
    { id: 1, username: "john_doe", password: "123456", email: "john.doe@example.com" },
    { id: 2, username: "jane_smith", password: "qwerty", email: "jane.smith@example.com" },
    { id: 3, username: "mike89", password: "pass123", email: "mike89@example.com" },
    { id: 4, username: "anna_22", password: "hello22", email: "anna22@example.com" },
    { id: 5, username: "peter_pan", password: "neverland", email: "peter.pan@example.com" },
    { id: 6, username: "lisa_w", password: "catsrock", email: "lisa.w@example.com" },
    { id: 7, username: "david77", password: "secure77", email: "david77@example.com" },
    { id: 8, username: "sarah_k", password: "mypassword", email: "sarah.k@example.com" },
    { id: 9, username: "alex99", password: "letmein", email: "alex99@example.com" },
    { id: 10, username: "emma_l", password: "emma123", email: "emma.l@example.com" }
]
const storedUsers = JSON.parse(localStorage.getItem("users"))
const initialUsers = storedUsers?.length > 0 ? storedUsers : users

export const usersSlice = createSlice({
    name: "users",
    initialState: {

        users: initialUsers,
        status: "idle",
        error: null
    },
    reducers: {
        deleteUser: (state, action) => {
            state.users = state.users.filter(u => u.id !== action.payload)
            localStorage.setItem("users", JSON.stringify(state.users))
        },
        createUser: (state, action) => {
            const newUser = {
                id: Date.now(),
                username: action.payload.username,
                password: action.payload.password,
                email: action.payload.email
            }
            state.users.push(newUser)
            localStorage.setItem("users", JSON.stringify(state.users))
        },
        editCurrentUser: (state, action) => {
            state.users = state.users.map(u =>
                u.id === action.payload.id ? { ...u, ...action.payload } : u
            );
            localStorage.setItem("users", JSON.stringify(state.users));
        }

    },

})

export const { deleteUser, createUser, editCurrentUser } = usersSlice.actions


export default usersSlice.reducer