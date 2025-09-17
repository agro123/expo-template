import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {
  ShowNotificationProps,
  TypeNotification
} from '../../components/ToastNotification/toastNotification.interface';

interface ToastNotificationState {
  show: boolean;
  title: string /* | DefaultTFuncReturn */;
  description?: string /* | DefaultTFuncReturn */ | null;
  type?: TypeNotification;
  from?: 'top' | 'bottom';
}


const initialState: ToastNotificationState = {
  show: false,
  title: '',
  description: '',
  type: 'normal',
  from: 'top',
};

export const toastNotificationSlice = createSlice({
  name: 'toastNotification',
  initialState,
  reducers: {
    showToastNotification: (
      state,
      {payload}: PayloadAction<ShowNotificationProps>,
    ) => {
      const {title, description, type} = payload;
      state.show = true;
      state.title = title;
      state.description = description;
      state.type = type;
    },
    hideToastNotification: state => {
      const {show, title, description, type} = initialState;
      state.show = show;
      state.title = title;
      state.description = description;
      state.type = type;
    },
  },
});

export const {showToastNotification, hideToastNotification} =
toastNotificationSlice.actions;

//export const selectCount = (state: RootState) => state.value;

export default toastNotificationSlice.reducer;
