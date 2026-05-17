function Cart({ cartItems }) {
  return (
    <div className="cart-sidebar">
      <h2>Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">
          Start shopping at Bev’s Market ✨
        </p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="cart-item">
            {item.name} is in your cart.
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;