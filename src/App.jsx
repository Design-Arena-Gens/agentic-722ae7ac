import FloorPlan from './components/FloorPlan.jsx';
import './App.css';

export default function App() {
  return (
    <div className="page">
      <main className="content">
        <header className="hero">
          <h1>Ground Floor Layout</h1>
          <p>
            Visual plan for a residence featuring a central hall (24 ft × 12 ft), two rooms on
            each side (12 ft × 11 ft), and a staircase located at one corner of the hall. The
            total building height is planned at 11 ft 6 in.
          </p>
        </header>

        <section className="plan-section">
          <h2>Floor Plan Diagram</h2>
          <FloorPlan />
        </section>

        <section className="details">
          <h2>Key Specifications</h2>
          <ul>
            <li>
              Central hall spans <strong>24 ft</strong> in length and <strong>12 ft</strong> in width, serving as
              the primary circulation and gathering space.
            </li>
            <li>
              Four adjacent rooms arranged symmetrically on both sides of the hall, each measuring
              <strong>12 ft × 11 ft</strong>, ideal for bedrooms or offices.
            </li>
            <li>
              Staircase positioned at the south-east corner of the hall to access upper levels
              without interrupting hall usage.
            </li>
            <li>
              Building headroom set at <strong>11 ft 6 in</strong>, allowing good ventilation and a sense of
              spaciousness.
            </li>
            <li>
              Total footprint width covers <strong>34 ft</strong> including rooms and hall; depth remains
              <strong>24 ft</strong>.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
