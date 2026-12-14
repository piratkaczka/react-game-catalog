import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  return (
    <div className="game-catalog">
      <div className="mb-4">
        <SearchBar />
      </div>

      {games.length > 0 && (
        <div className="row g-4 game-list">
          {games.map((game) => (
            <div key={game.id} className="col-12 col-sn-6 col-md-4 cold-lg-3">
              <GameCard game={game} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GameCatalog;
