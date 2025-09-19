
import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
    name: "modal",
    initialState: {
        deleteModalOpen: false,
        userId: null,
    },
    reducers: {
        openDeleteModal: (state, action) => {
            state.deleteModalOpen = true;
            state.userId = action.payload;
        },
        closeDeleteModal: (state) => {
            state.deleteModalOpen = false;
            state.userId = null;
        },
    },
});

export const { openDeleteModal, closeDeleteModal } = modalSlice.actions;


export default modalSlice.reducer;
