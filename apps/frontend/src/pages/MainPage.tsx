import { KronosChat } from '../components/KronosChat';
import { WidgetsPlaceholder } from '../components/WidgetsPlaceholder';

export function MainPage() {
  return (
    <div className="main-grid">
      <KronosChat />
      <WidgetsPlaceholder />
    </div>
  );
}
