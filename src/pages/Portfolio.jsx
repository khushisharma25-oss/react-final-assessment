import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import CoinCard from "../components/CoinCard";
import { Link } from "react-router-dom";
import "../styles/Portfolio.css";

function Portfolio() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="portfolio-page">

      <div className="portfolio-header">
        <h1>My Portfolio</h1>
        <p>
          These are the cryptocurrencies you've marked as favourites.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-card">
          <div className="empty-icon">⭐</div>

          <h2>No favourite coins added yet.</h2>

          <p>
            Go to the Dashboard and click on <b>☆ Add to Favourites</b>
            <br />
            to see them here.
          </p>

          <Link to="/" className="back-btn">
            ← Go to Dashboard
          </Link>
        </div>
      ) : (
        <>
          <div className="portfolio-count">
            {favorites.length} Favourite Coin
            {favorites.length > 1 ? "s" : ""}
          </div>

          <div className="portfolio-grid">
            {favorites.map((coin) => (
              <CoinCard key={coin.id} coin={coin} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Portfolio;