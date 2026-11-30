import { Link } from 'react-router-dom';
import type { SmartDevice } from '../types';

interface DeviceCardProps {
  device: SmartDevice;
  onToggle: (id: string) => void;
}

export function DeviceCard({ device, onToggle }: DeviceCardProps) {
  return (
    <article className="device-card">
      <div className="device-card-top">
        <div>
          <h3>{device.name}</h3>
          <p className="muted">
            {device.room} · {device.type}
          </p>
        </div>
        <button
          type="button"
          className={device.isOn ? 'toggle-btn on' : 'toggle-btn'}
          onClick={() => onToggle(device.id)}
        >
          {device.isOn ? 'On' : 'Off'}
        </button>
      </div>
      <div className="device-card-footer">
        <span className="muted">{device.statusText}</span>
        <Link to={`/devices/${device.id}`} className="text-link">
          Manage →
        </Link>
      </div>
    </article>
  );
}
