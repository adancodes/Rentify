import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/api";
import { formatPrice } from "../utils/currency";

function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchOrders() {
      setLoading(true);
      setError("");

      try {
        const data = await getMyOrders();
        if (isMounted) {
          setOrders(data);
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

    fetchOrders();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header-simple">
          <span className="eyebrow-text">Account</span>
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">
            Track all rental orders placed with your Rentify account.
          </p>
        </div>

        {loading && <p className="loading-text">Loading your orders...</p>}

        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && orders.length === 0 && (
          <div className="empty-state">
            <h2>No orders yet</h2>
            <p>Browse our catalog and place your first rental order today.</p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="orders-list">
            {orders.map((order) => (
              <article key={order._id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <span className="order-label">Order ID</span>
                    <strong className="mono-id">{order._id}</strong>
                  </div>
                  <div>
                    <span className="order-label">Placed on</span>
                    <strong>
                      {new Date(order.orderDate).toLocaleDateString()}
                    </strong>
                  </div>
                  <span className="pill pill-success">{order.status}</span>
                </div>

                <div className="order-card-body">
                  {order.products.map((item, index) => (
                    <div key={index} className="order-product-row">
                      <div className="order-product-left">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="order-product-thumb"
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
                      <strong>{formatPrice(item.itemTotal)}</strong>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <span className="checkout-item-meta">
                    Deliver to: {order.customerInfo?.address}
                  </span>
                  <div className="order-total">
                    <span>Total</span>
                    <strong>{formatPrice(order.totalAmount)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrdersPage;
