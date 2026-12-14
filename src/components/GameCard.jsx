import { useRef } from "react";
function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  return (
    <div className="card h-100 shadow-sm border-0 game-card">
      {/* zdjęcie i rok */}
      <div className="position-relative">
        <img
          src={game.image}
          alt="Game Title Cover"
          className="card-img-top object-fit-cover"
          style={{ height: "200px" }}
        />

        <span className="badge bg-dark bg-opacity-75 position-absolute top-0 end-0 m-2">
          {game.year}
        </span>
      </div>

      {/* body */}
      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge rounded-pill text-bg-secondary">
            {game.genre}
          </span>
        </div>

        <h5 className="card-title fw-bold mb-2">{game.title}</h5>

        <p className="card-text text-muted small flex-grow-1 gameDescription">
          {game.description}
        </p>
      </div>

      {/* cena */}
      <div className="card-footer bg-transparent border-top-0 d-flex justify-content-between align-items-center pb-3">
        <span className="fs-5 fw-bold text-primary">{game.price} zł</span>
        <a href="#" className="btn btn-sm btn-outline-primary">
          Zobacz szczegóły
        </a>
      </div>
    </div>
  );
}

export default GameCard;
