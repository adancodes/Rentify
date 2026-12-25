import { Link, useLocation } from "react-router-dom";
import { formatPrice } from "../utils/currency";

function OrderConfirmationPage() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <h2>No recent order found</h2>
            <p>You can view all of your placed rental orders in My Orders.</p>
            <Link to="/my-orders" className="btn btn-primary">
              Go to My Orders
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <span className="success-circle" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <h1>Order Confirmed!</h1>
            <p className="page-subtitle">
              Thank you for renting with Rentify. Your order has been saved
              successfully.
            </p>
            <span className="pill pill-success">Status: {order.status}</span>
          </div>

          <div className="confirmation-details">
            <div className="summary-row">
              <span>Order ID</span>
              <strong className="mono-id">{order._id}</strong>
            </div>
            <div className="summary-row">
              <span>Order Date</span>
              <span>{new Date(order.orderDate).toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Customer</span>
              <span>{order.customerInfo?.fullName}</span>
            </div>
            <div className="summary-row">
              <span>Phone</span>
              <span>{order.customerInfo?.phone}</span>
            </div>
            <div className="summary-row">
              <span>Address</span>
              <span>{order.customerInfo?.address}</span>
            </div>
          </div>

          <h2 className="confirmation-section-title">Ordered Products</h2>

          <div className="checkout-items-list">
            {order.products.map((item, index) => (
              <div key={index} className="checkout-item-row">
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
                      {item.rentalDays > 1 ? "s" : ""} &times; {item.quantity}
                    </div>
                  </div>
                </div>
                <strong>{formatPrice(item.itemTotal)}</strong>
              </div>
            ))}
          </div>

          <div className="summary-row summary-total">
            <span>Total Amount (Simulated)</span>
            <span>{formatPrice(order.totalAmount)}</span>
          </div>

          <div className="confirmation-actions">
            <Link to="/my-orders" className="btn btn-primary btn-lg">
              View My Orders
            </Link>
            <Link to="/products" className="btn btn-outline btn-lg">
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderConfirmationPage;
