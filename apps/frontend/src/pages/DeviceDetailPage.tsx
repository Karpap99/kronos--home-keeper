import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { INITIAL_DEVICES } from '../data/devices';

export function DeviceDetailPage() {
  const { deviceId } = useParams<{ deviceId: string }>();
  const initialDevice = INITIAL_DEVICES.find((d) => d.id === deviceId);

  const [name, setName] = useState(initialDevice?.name ?? '');
  const [room, setRoom] = useState(initialDevice?.room ?? '');
  const [isOn, setIsOn] = useState(initialDevice?.isOn ?? false);

  if (!initialDevice) {
    return (
      <div className="panel">
        <h1>Device not found</h1>
        <p className="muted">No device matches ID "{deviceId}".</p>
        <Link to="/devices" className="text-link">
          ← Back to Smart Devices
        </Link>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div>
        <Link to="/devices" className="text-link">
          ← Back to Smart Devices
        </Link>
      </div>

      <section className="panel device-detail-panel">
        <div className="panel-header">
          <div>
            <h1>{name}</h1>
            <p className="muted">
              {room} · {initialDevice.type}
            </p>
          </div>
          <button
            type="button"
            className={isOn ? 'toggle-btn on' : 'toggle-btn'}
            onClick={() => setIsOn((prev) => !prev)}
          >
            {isOn ? 'On' : 'Off'}
          </button>
        </div>

        <div className="detail-fields">
          <label className="field">
            <span>Device Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field">
            <span>Room</span>
            <input
              type="text"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            />
          </label>
        </div>
      </section>
    </div>
  );
}
