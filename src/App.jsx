import { useContext } from "react";
import ClickContext from "./components/ClickContext";
import "./App.css";

function App() {
  const { clicks, reset } = useContext(ClickContext);

  return (
    <main className="clicks">
      <header className="clicks__head">
        <h1>Clicks</h1>
        <div className="clicks__stats">
          <span className="badge">Всього: {clicks.length}</span>
          <button
            type="button"
            className="reset-btn"
            onClick={reset}
            disabled={clicks.length === 0}
          >
            Скинути
          </button>
        </div>
      </header>

      {clicks.length === 0 ? (
        <p className="clicks__empty">Клікніть будь-де на сторінці…</p>
      ) : (
        <ul className="clicks__list">
          {clicks.map((click) => (
            <li key={click.id} className="click-card">
              <div className="click-card__coords">
                <span>X: {click.x}</span>
                <span>Y: {click.y}</span>
              </div>
              <time className="click-card__time">
                {new Date(click.time).toLocaleTimeString()}
              </time>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
