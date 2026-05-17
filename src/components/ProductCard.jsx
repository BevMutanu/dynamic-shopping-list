function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <h3>
        {product.name} {product.category === "Fruit" ? "🍎" : "🥛"}
      </h3>

      <p>{product.category}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;