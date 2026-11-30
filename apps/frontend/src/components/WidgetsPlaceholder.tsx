const PLACEHOLDER_WIDGETS = [
  { id: 'w1', title: 'Widget Slot 1', description: 'To be defined later' },
  { id: 'w2', title: 'Widget Slot 2', description: 'To be defined later' },
  { id: 'w3', title: 'Widget Slot 3', description: 'To be defined later' },
  { id: 'w4', title: 'Widget Slot 4', description: 'To be defined later' },
];

export function WidgetsPlaceholder() {
  return (
    <section className="panel widgets-panel" aria-label="Dashboard Widgets">
      <div className="panel-header">
        <h2>Widgets</h2>
      </div>
      <div className="widgets-grid">
        {PLACEHOLDER_WIDGETS.map((widget) => (
          <div key={widget.id} className="widget-card">
            <h3>{widget.title}</h3>
            <p className="muted">{widget.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
