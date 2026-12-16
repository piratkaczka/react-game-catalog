function GameCard({ game, onOpenDetails }) {
  return (
    <article className="game-card">
      <div className="game-card__image-wrapper">
        <img
          src={game.image}
          alt={`Okładka gry ${game.title}`}
          className="game-card__image"
          loading="lazy"
        />
        <span className="game-card__year">{game.year}</span>
      </div>

      <div className="game-card__body">
        <span className="game-card__genre">{game.genre}</span>
        <h3 className="game-card__title">{game.title}</h3>
        <p className="game-card__description">{game.description}</p>
      </div>

      <div className="game-card__footer">
        <span className="game-card__price">
          {game.price === 0 ? "Free" : `${game.price} zł`}
        </span>
        <button
          className="game-card__button"
          onClick={() => onOpenDetails(game)}
        >
          Szczegóły
          <svg
            className="button-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default GameCard;
