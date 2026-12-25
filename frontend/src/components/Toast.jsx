import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Toast() {
  const { toastMessage, dismissToast } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-check" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <span className="toast-text">{toastMessage}</span>
      <Link to="/cart" className="toast-link" onClick={dismissToast}>
        View Cart
      </Link>
      <button
        type="button"
        className="toast-close"
        onClick={dismissToast}
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>
  );
}

export default Toast;
