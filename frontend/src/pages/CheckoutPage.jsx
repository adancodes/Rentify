import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";
import { formatPrice } from "../utils/currency";

function CheckoutPage() {
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (cartItems.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <h1 className="page-title">Checkout</h1>
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Add rental products to your cart before checking out.</p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const orderPayload = {
        customerInfo,
        products: cartItems.map((item) => ({
          product: item._id,
          rentalDays: item.rentalDays,
          quantity: item.quantity,
        })),
      };

      const data = await createOrder(orderPayload);
      clearCart();
      navigate("/order-confirmation", {
        state: { order: data.order },
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header-simple">
          <span className="eyebrow-text">Checkout</span>
          <h1 className="page-title">Complete Your Rental</h1>
          <p className="page-subtitle">
            Review your items and enter your delivery or pickup details below.
          </p>
        </div>

        <div className="checkout-layout">
          <div className="checkout-form-card">
            <h2>Customer Information</h2>

            <div className="alert alert-info">
              <strong>Simulated Checkout:</strong> No online payment card is
              required. Your rental order will be saved directly to MongoDB.
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={customerInfo.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={customerInfo.phone}
                  onChange={handleChange}
                  placeholder="e.g. 0300 1234567"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Delivery / Pickup Address</label>
                <textarea
                  id="address"
                  name="address"
                  rows="3"
                  value={customerInfo.address}
                  onChange={handleChange}
                  placeholder="House / Street, Area, City (e.g. Lahore, Islamabad, Karachi)"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block btn-lg"
                disabled={loading}
              >
                {loading
                  ? "Placing Order..."
                  : `Place Rental Order — ${formatPrice(cartTotal)}`}
              </button>
            </form>
          </div>

          <aside className="summary-card sticky-summary">
            <h2>Selected Products</h2>

            <div className="checkout-items-list">
              {cartItems.map((item) => {
                const subtotal =
                  item.pricePerDay * item.rentalDays * item.quantity;

                return (
                  <div key={item._id} className="checkout-item-row">
                    <div className="checkout-item-left">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="checkout-thumb"
                      />
                      <div>
                        <div className="checkout-item-name">{item.name}</div>
                        <div className="checkout-item-meta">
                          {formatPrice(item.pricePerDay)}/day &times;{" "}
                          {item.rentalDays} day
                          {item.rentalDays > 1 ? "s" : ""} &times;{" "}
                          {item.quantity}
                        </div>
                      </div>
                    </div>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                );
              })}
            </div>

            <div className="summary-row summary-total">
              <span>Total Amount</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;
