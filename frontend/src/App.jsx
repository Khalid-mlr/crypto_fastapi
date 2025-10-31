import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export default function App() {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ts, setTs] = useState("");

  async function getTonPrice() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/ton`);
      if (!res.ok) throw new Error(`Bad status: ${res.status}`);
      const data = await res.json();
      const value = data["the-open-network"]?.usd;
      setPrice(typeof value === "number" ? value : null);
      setTs(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Fetch TON failed:", e);
      setPrice(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTonPrice();
  }, []);

  return (
    <div className="app">
      <div className="sidebar">
        <h2>Crypto Tracker</h2>
        <div className="coin active">
          <img
            src="https://s2.coinmarketcap.com/static/img/coins/64x64/11419.png"
            alt="Toncoin"
          />
          <span>Toncoin</span>
        </div>
      </div>

      <div className="content">
        <div className="card">
          <img
            src="https://s2.coinmarketcap.com/static/img/coins/64x64/11419.png"
            alt="Toncoin"
            className="coin-logo"
          />
          <h1>Toncoin</h1>

          <div className="price">
            {price === null ? "$--" : `$${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          </div>

          <div className="timestamp">
            {loading ? "Updating..." : ts ? `Updated at ${ts}` : "Ready"}
          </div>

          {loading && <div className="loader" />}

          <button onClick={getTonPrice} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>
    </div>
  );
}
