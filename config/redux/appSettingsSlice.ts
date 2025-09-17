import {createSlice} from '@reduxjs/toolkit';

// Define a type for the slice state
interface AppSettingState {
  isHideBottomBar: boolean;
  isHideTopBar: boolean;
  isUpSearchTopBar: boolean;
  isRenderingTopBar: boolean;
}

// Define the initial state using that type
const initialState: AppSettingState = {
  isHideBottomBar: false,
  isHideTopBar: true,
  isUpSearchTopBar: false,
  isRenderingTopBar: false,
};

export const appSettingsSlice = createSlice({
  name: 'appSettings',
  initialState,
  reducers: {
    showBottomBar: (state, {payload}) => {
      state.isHideBottomBar = payload;
    },
    showTopBar: (state, {payload}) => {
      state.isHideTopBar = payload;
    },
    runAnimationTopBar: (state, {payload}: {payload: 'up' | 'down'}) => {
      state.isUpSearchTopBar = payload === 'up';
    },
    renderTopBar: (state, {payload}) => {
      state.isRenderingTopBar = payload;
      state.isHideTopBar = !payload;
    },
  },
});

export const {showBottomBar, showTopBar, runAnimationTopBar, renderTopBar} =
  appSettingsSlice.actions;

export default appSettingsSlice.reducer;
