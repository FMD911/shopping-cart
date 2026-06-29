import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="home">
      <div className="hero">
        <h1>Welcome to PokéMart</h1>

        <p>
          Your official Pokémon supply shop. Buy items, prepare your team,
          and explore the world like a real trainer.
        </p>

        <div className="hero-badges">
          <span>🧪 Healing Items</span>
          <span>🔴 Poké Balls</span>
          <span>⚡ Status Cure</span>
        </div>

        <button
          className="cta"
          onClick={() => navigate("/shop")}
        >
          Start Shopping
        </button>
      </div>
    </main>
  );
}

export default Home;