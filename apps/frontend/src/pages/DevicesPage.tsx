import { useState } from 'react';
import { DeviceCard } from '../components/DeviceCard';
import { INITIAL_DEVICES } from '../data/devices';
import type { SmartDevice } from '../types';

export function DevicesPage() {
  const [devices, setDevices] = useState<SmartDevice[]>(INITIAL_DEVICES);
  const [filter, setFilter] = useState<string>('all');

  const handleToggle = (id: string) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === id
          ? {
              ...device,
              isOn: !device.isOn,
              statusText: !device.isOn ? 'Active' : 'Off',
            }
          : device,
      ),
    );
  };

  const filteredDevices =
    filter === 'all' ? devices : devices.filter((d) => d.type === filter);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>Smart Devices</h1>
          <p className="muted">Manage and control connected home devices.</p>
        </div>

        <div className="filter-group" role="group" aria-label="Filter devices by type">
          {['all', 'light', 'thermostat', 'lock', 'sensor'].map((type) => (
            <button
              key={type}
              type="button"
              className={filter === type ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="devices-grid">
        {filteredDevices.map((device) => (
          <DeviceCard key={device.id} device={device} onToggle={handleToggle} />
        ))}
      </div>
    </div>
  );
}
