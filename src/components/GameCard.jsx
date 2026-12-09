import { useRef } from "react";
function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <p>Gatunek: {game.genre}</p>
        <p>Cena: {game.price} zł</p>
        <p>Rok wydania: {game.year}</p>
        <p ></p>
        <img src={game.image}/>
        <button className="btn btn-primary">Szczegóły</button>
      </div>
    </div>
  );
}

export default GameCard;
