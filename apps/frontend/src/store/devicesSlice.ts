import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { INITIAL_DEVICES } from '../data/devices';
import type { SmartDevice } from '../types';

interface DevicesState {
  items: SmartDevice[];
}

const initialState: DevicesState = {
  items: INITIAL_DEVICES,
};

const devicesSlice = createSlice({
  name: 'devices',
  initialState,
  reducers: {
    toggleDevice(state, action: PayloadAction<string>) {
      const device = state.items.find((d) => d.id === action.payload);
      if (device) {
        device.isOn = !device.isOn;
        device.statusText = device.isOn ? 'Active' : 'Off';
      }
    },
    updateDevice(
      state,
      action: PayloadAction<{ id: string; name: string; room: string }>,
    ) {
      const device = state.items.find((d) => d.id === action.payload.id);
      if (device) {
        device.name = action.payload.name;
        device.room = action.payload.room;
      }
    },
  },
});

export const { toggleDevice, updateDevice } = devicesSlice.actions;
export default devicesSlice.reducer;
