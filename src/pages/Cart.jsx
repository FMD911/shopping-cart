import { useState } from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const [message, setMessage] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleCheckout() {
    if (cart.length === 0) {
      setMessage("Cart is empty!");
      return;
    }

    setMessage("🎉 Order placed successfully!");

    setTimeout(() => {
      clearCart();
      setMessage("");
    }, 2000);
  }

  return (
    <main className="cart">
      <h2>Your PokéBag</h2>

      {message && <p className="checkout-msg">{message}</p>}

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.icon}</span>
              <span>{item.name}</span>
              <span>x{item.quantity}</span>
              <span>{item.price * item.quantity} ₽</span>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: {total} ₽</h3>

          <div className="cart-actions">
            <button onClick={clearCart}>Clear Cart</button>

            <button className="checkout" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;