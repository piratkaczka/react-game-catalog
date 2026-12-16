import { useEffect } from "react";

function GameModal({ game, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);

    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!game) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Zamknij">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-image-wrapper">
          <img src={game.image} alt={game.title} className="modal-image" />
        </div>

        <div className="modal-body">
          <div className="modal-header">
            <span className="modal-genre">{game.genre}</span>
            <span className="modal-year">{game.year}</span>
          </div>

          <h2 className="modal-title">{game.title}</h2>

          <p className="modal-description">{game.description}</p>

          <div className="modal-footer">
            <span className="modal-price">
              {game.price === 0 ? "Free" : `${game.price} zł`}
            </span>
            <button className="modal-buy-btn">Dodaj do koszyka</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameModal;
