import { memo, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import "../styles/CoinCard.css";

function CoinCard({ coin }) {
  const { favorites, dispatch } = useContext(FavoritesContext);

  const isFavorite = favorites.some((item) => item.id === coin.id);

  const handleFavorite = () => {
    dispatch({
      type: "TOGGLE",
      payload: coin,
    });
  };

  return (
    <div className="coin-card">
      <img src={coin.image} alt={coin.name} />

      <h3>{coin.name}</h3>

      <p>{coin.symbol.toUpperCase()}</p>

      <p>${coin.current_price}</p>

      <button
        className={isFavorite ? "remove" : ""}
        onClick={handleFavorite}
      >
        {isFavorite ? "★ Remove" : "☆ Add"}
      </button>
    </div>
  );
}

export default memo(CoinCard);