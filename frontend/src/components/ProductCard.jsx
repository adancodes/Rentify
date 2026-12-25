import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/currency";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = () => {
    addToCart(product, 1, 1);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <span className="product-category-badge">{product.category}</span>
      </Link>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span
            className={`availability-dot ${
              product.available ? "is-available" : "is-unavailable"
            }`}
          >
            <i aria-hidden="true" />
            {product.available ? "Available" : "Unavailable"}
          </span>
        </div>

        <Link to={`/products/${product._id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>

        <p className="product-snippet">{product.description}</p>

        <div className="product-card-footer">
          <div className="product-price">
            <strong>{formatPrice(product.pricePerDay)}</strong>
            <span>/ day</span>
          </div>

          <div className="product-card-actions">
            <Link
              to={`/products/${product._id}`}
              className="btn btn-outline btn-sm"
            >
              Details
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleQuickAdd}
              disabled={!product.available}
            >
              {product.available ? "+ Add" : "Out"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
