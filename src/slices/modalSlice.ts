import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ModalState } from '../types';

const initialState: ModalState = {
  isVisible: false,
  type: null,
  data: null,
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    showModal: (state, action: PayloadAction<{ type: 'editProduct'; data: any }>) => {
      state.isVisible = true;
      state.type = action.payload.type;
      state.data = action.payload.data;
    },
    hideModal: (state) => {
      state.isVisible = false;
      state.type = null;
      state.data = null;
    },
  },
});

export const { showModal, hideModal } = modalSlice.actions;
export default modalSlice.reducer;
