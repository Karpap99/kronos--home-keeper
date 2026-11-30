import { Link, useParams } from 'react-router-dom';
import { toggleDevice, updateDevice } from '../store/devicesSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function DeviceDetailPage() {
  const { deviceId } = useParams<{ deviceId: string }>();
  const dispatch = useAppDispatch();
  const device = useAppSelector((state) =>
    state.devices.items.find((d) => d.id === deviceId),
  );

  if (!device) {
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
            <h1>{device.name}</h1>
            <p className="muted">
              {device.room} · {device.type}
            </p>
          </div>
          <button
            type="button"
            className={device.isOn ? 'toggle-btn on' : 'toggle-btn'}
            onClick={() => dispatch(toggleDevice(device.id))}
          >
            {device.isOn ? 'On' : 'Off'}
          </button>
        </div>

        <div className="detail-fields">
          <label className="field">
            <span>Device Name</span>
            <input
              type="text"
              value={device.name}
              onChange={(e) =>
                dispatch(
                  updateDevice({
                    id: device.id,
                    name: e.target.value,
                    room: device.room,
                  }),
                )
              }
            />
          </label>

          <label className="field">
            <span>Room</span>
            <input
              type="text"
              value={device.room}
              onChange={(e) =>
                dispatch(
                  updateDevice({
                    id: device.id,
                    name: device.name,
                    room: e.target.value,
                  }),
                )
              }
            />
          </label>
        </div>
      </section>
    </div>
  );
}
