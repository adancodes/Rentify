import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/currency";

function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateRentalDays,
    updateQuantity,
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <h1 className="page-title">Your Rental Cart</h1>
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </div>
            <h2>Your cart is empty</h2>
            <p>
              Explore cameras, gaming consoles, laptops, and electronics to
              start building your rental order.
            </p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header-simple">
          <span className="eyebrow-text">Cart</span>
          <h1 className="page-title">Your Rental Cart</h1>
          <p className="page-subtitle">
            Adjust rental days or quantities before heading to checkout.
          </p>
        </div>

        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => {
              const subtotal = item.pricePerDay * item.rentalDays * item.quantity;

              return (
                <div key={item._id} className="cart-item">
                  <Link to={`/products/${item._id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                  </Link>

                  <div className="cart-item-info">
                    <span className="cart-item-category">{item.category}</span>
                    <Link
                      to={`/products/${item._id}`}
                      className="cart-item-title"
                    >
                      {item.name}
                    </Link>
                    <p className="cart-item-price">
                      {formatPrice(item.pricePerDay)} / day
                    </p>

                    <div className="cart-item-controls">
                      <div className="control-group">
                        <span className="control-label">Days</span>
                        <div className="stepper stepper-sm">
                          <button
                            type="button"
                            onClick={() =>
                              updateRentalDays(
                                item._id,
                                Math.max(1, item.rentalDays - 1)
                              )
                            }
                            aria-label="Decrease days"
                          >
                            &minus;
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.rentalDays}
                            onChange={(e) =>
                              updateRentalDays(item._id, e.target.value)
                            }
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateRentalDays(item._id, item.rentalDays + 1)
                            }
                            aria-label="Increase days"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="control-group">
                        <span className="control-label">Qty</span>
                        <div className="stepper stepper-sm">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            aria-label="Decrease quantity"
                          >
                            &minus;
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(item._id, e.target.value)
                            }
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item._id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <span className="cart-item-subtotal">
                      {formatPrice(subtotal)}
                    </span>
                    <button
                      type="button"
                      className="btn-text-danger"
                      onClick={() => removeFromCart(item._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="summary-card sticky-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Units</span>
              <span>{cartCount}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <div className="summary-row">
              <span>Service Fee</span>
              <span className="text-success">Free</span>
            </div>

            <div className="summary-row summary-total">
              <span>Total Price</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>

            <p className="summary-note">
              Formula: Daily Price &times; Rental Days &times; Quantity. All
              prices are listed in Pakistani Rupees (PKR).
            </p>

            <button
              type="button"
              className="btn btn-primary btn-block btn-lg"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <Link
              to="/products"
              className="btn btn-outline btn-block"
              style={{ marginTop: "10px" }}
            >
              Continue Browsing
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
