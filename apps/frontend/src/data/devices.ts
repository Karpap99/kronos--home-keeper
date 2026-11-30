import type { SmartDevice } from '../types';

export const INITIAL_DEVICES: SmartDevice[] = [
  {
    id: 'living-light',
    name: 'Living Room Light',
    room: 'Living Room',
    type: 'light',
    isOn: true,
    statusText: 'Brightness 80%',
  },
  {
    id: 'hall-thermostat',
    name: 'Main Thermostat',
    room: 'Hallway',
    type: 'thermostat',
    isOn: true,
    statusText: '21.5°C',
  },
  {
    id: 'front-lock',
    name: 'Front Door Lock',
    room: 'Entrance',
    type: 'lock',
    isOn: true,
    statusText: 'Locked',
  },
  {
    id: 'kitchen-sensor',
    name: 'Kitchen Air Sensor',
    room: 'Kitchen',
    type: 'sensor',
    isOn: false,
    statusText: 'Standby',
  },
];
