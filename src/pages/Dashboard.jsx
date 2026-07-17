import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCoins } from "../services/api";
import SearchBar from "../components/SearchBar";
import CoinCard from "../components/CoinCard";
import useDebounce from "../hooks/useDebounce";
import "../styles/Dashboard.css";

function Dashboard() {
  const [search, setSearch] = useState("");

  const searchValue = useDebounce(search, 500);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["coins"],
    queryFn: getCoins,
    refetchInterval: 10000,
  });

  if (isLoading) {
    return <h2 className="loading">Loading...</h2>;
  }

  if (isError) {
    return <h2 className="error">Something went wrong.</h2>;
  }

  const filteredCoins = data.filter((coin) =>
    coin.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>
          Crypto <span>Dashboard</span>
        </h1>

        <p className="subtitle">
          Track live cryptocurrency prices and manage your favourites.
        </p>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="coin-grid">
        {filteredCoins.map((coin) => (
          <CoinCard
            key={coin.id}
            coin={coin}
          />
        ))}
      </div>

    </div>
  );
}

export default Dashboard;