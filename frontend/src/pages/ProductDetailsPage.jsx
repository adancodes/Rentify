import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/currency";

const QUICK_DURATIONS = [1, 3, 7, 14];

function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [rentalDays, setRentalDays] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProduct() {
      setLoading(true);
      setError("");

      try {
        const data = await getProductById(id);
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product, rentalDays, quantity);
    setAddedMessage(
      `${product.name} (${rentalDays} day${rentalDays > 1 ? "s" : ""}, qty ${quantity}) added to your cart.`
    );
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <p className="loading-text">Loading product details...</p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="alert alert-error">
            {error || "Product not found."}
          </div>
          <Link to="/products" className="btn btn-outline">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const estimatedTotal = product.pricePerDay * rentalDays * quantity;

  return (
    <section className="page-section">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="details-layout">
          <div className="details-image-card">
            <img
              src={product.image}
              alt={product.name}
              className="details-image"
            />
          </div>

          <div className="details-info">
            <div className="details-badges">
              <span className="pill pill-accent">{product.category}</span>
              <span
                className={`pill ${
                  product.available ? "pill-success" : "pill-muted"
                }`}
              >
                {product.available ? "Available Now" : "Unavailable"}
              </span>
            </div>

            <h1>{product.name}</h1>

            <div className="details-price">
              <strong>{formatPrice(product.pricePerDay)}</strong>
              <span>/ day</span>
            </div>

            <p className="details-description">{product.description}</p>

            <div className="trust-list">
              <div className="trust-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Tested &amp; cleaned before every rental</span>
              </div>
              <div className="trust-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Flexible rental durations from 1 day onward</span>
              </div>
            </div>

            <div className="rental-box">
              <div className="rental-box-header">
                <h3>Configure Your Rental</h3>
              </div>

              <div className="quick-durations">
                <span className="field-label">Quick pick duration</span>
                <div className="duration-pills">
                  {QUICK_DURATIONS.map((days) => (
                    <button
                      key={days}
                      type="button"
                      className={`duration-pill ${
                        rentalDays === days ? "active" : ""
                      }`}
                      onClick={() => setRentalDays(days)}
                    >
                      {days} {days === 1 ? "Day" : "Days"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rental-inputs">
                <div className="form-group">
                  <label htmlFor="rentalDays">Rental Days</label>
                  <div className="stepper">
                    <button
                      type="button"
                      onClick={() => setRentalDays((d) => Math.max(1, d - 1))}
                      aria-label="Decrease rental days"
                    >
                      &minus;
                    </button>
                    <input
                      id="rentalDays"
                      type="number"
                      min="1"
                      value={rentalDays}
                      onChange={(e) =>
                        setRentalDays(Math.max(1, Number(e.target.value) || 1))
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setRentalDays((d) => d + 1)}
                      aria-label="Increase rental days"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Quantity</label>
                  <div className="stepper">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                    >
                      &minus;
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="rental-breakdown">
                <div className="summary-row">
                  <span>
                    {formatPrice(product.pricePerDay)} &times; {rentalDays} day
                    {rentalDays > 1 ? "s" : ""} &times; {quantity} unit
                    {quantity > 1 ? "s" : ""}
                  </span>
                  <strong>{formatPrice(estimatedTotal)}</strong>
                </div>
                <div className="rental-estimate">
                  <span>Estimated Total</span>
                  <strong>{formatPrice(estimatedTotal)}</strong>
                </div>
              </div>

              {addedMessage && (
                <div className="alert alert-success">
                  {addedMessage}{" "}
                  <Link to="/cart" className="alert-link">
                    View Cart &rarr;
                  </Link>
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary btn-block btn-lg"
                onClick={handleAddToCart}
                disabled={!product.available}
              >
                {product.available ? "Add to Rental Cart" : "Unavailable"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
