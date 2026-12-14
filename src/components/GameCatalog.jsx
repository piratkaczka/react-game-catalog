import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from "react"

function GameCatalog({ games }) {
const [searchText, setSearchText] = useState("");
const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
);
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)

  return (
    <div className="game-catalog">
      <SearchBar searchText={searchText} onSearchChange={setSearchText}/>
      <div className="row game-list">
        
          {filteredGames.map(item => (
            <div className="col-12 col-md-6 col-lg-4" key={item.id}>
              <GameCard game={item} />
            </div>
          ))}
        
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
