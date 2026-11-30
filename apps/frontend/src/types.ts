export interface SmartDevice {
  id: string;
  name: string;
  room: string;
  type: 'light' | 'thermostat' | 'lock' | 'sensor';
  isOn: boolean;
  statusText: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'kronos';
  text: string;
  timestamp: string;
}
