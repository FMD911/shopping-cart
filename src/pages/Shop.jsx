import { useToast } from "../context/ToastContext";
import { useCart } from "../context/CartContext";
import { items } from "../data/items";

function Shop() {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  function handleAdd(item) {
    addToCart(item);
    showToast(`${item.name} added`);
  }

  return (
    <main className="shop">
      <h2>PokéMart</h2>

      <div className="shop-grid">
        {items.map((item) => (
          <div key={item.id} className="shop-card">
            <div className="icon">{item.icon}</div>

            <h3>{item.name}</h3>
            <p>{item.effect}</p>
            <p className="price">{item.price} ₽</p>

            <button onClick={() => handleAdd(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Shop;