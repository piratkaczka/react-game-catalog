import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  // TODO: dopracować układ strony (nagłówek, odstępy)

  return (
    <div className="app-wrapper min-vh-100 py-4">
      <div className="container">
        <header className="app-header d-flex align-items-center justify-content between pb-4 mb-4 border-bottom border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-3">
            <h1 className="app-title h3 fw-bold mb-0 text-black">
              Game Catalog
            </h1>
          </div>
        </header>
        <GameCatalog games={games} />
      </div>
    </div>
  );
}

export default App;
