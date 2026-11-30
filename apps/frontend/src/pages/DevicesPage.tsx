import { useState } from 'react';
import { DeviceCard } from '../components/DeviceCard';
import { toggleDevice } from '../store/devicesSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function DevicesPage() {
  const dispatch = useAppDispatch();
  const devices = useAppSelector((state) => state.devices.items);
  const [filter, setFilter] = useState<string>('all');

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
          <DeviceCard
            key={device.id}
            device={device}
            onToggle={(id) => dispatch(toggleDevice(id))}
          />
        ))}
      </div>
    </div>
  );
}
