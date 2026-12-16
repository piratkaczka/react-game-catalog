import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import GameModal from "./GameModal.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  const [searchText, setSearchText] = useState("");
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = games.filter((game) => {
    const search = searchText.toLowerCase();
    return (
      game.title.toLowerCase().includes(search) ||
      game.genre.toLowerCase().includes(search) ||
      game.year.toString().includes(search)
    );
  });

  return (
    <div className="game-catalog">
      <div className="catalog-header">
        <SearchBar searchText={searchText} onSearchChange={setSearchText} />
      </div>

      {filteredGames.length > 0 ? (
        <div className="game-grid">
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onOpenDetails={() => setSelectedGame(game)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Nie znaleziono gier pasujących do wyszukiwania.</p>
        </div>
      )}

      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </div>
  );
}

export default GameCatalog;
