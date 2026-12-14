import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  const [searchText, setSearchText] = useState("");
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase()),
  );
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  return (
    <div className="game-catalog">
      <div className="mb-4">
        <SearchBar searchText={searchText} onSearchChange={setSearchText} />
      </div>

      {filteredGames.length > 0 && (
        <div className="row g-4 game-list">
          {filteredGames.map((game) => (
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
