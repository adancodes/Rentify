import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="navbar-brand footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </span>
            <span>Rentify</span>
          </Link>
          <p className="footer-text">
            Affordable daily tech and gear rentals across Pakistan. Rent
            cameras, consoles, laptops, and essentials without the cost of
            buying.
          </p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <Link to="/">Home</Link>
          <Link to="/products">All Products</Link>
          <Link to="/cart">Rental Cart</Link>
          <Link to="/my-orders">My Orders</Link>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <Link to="/products?category=Cameras">Cameras</Link>
          <Link to="/products?category=Gaming%20Consoles">Gaming Consoles</Link>
          <Link to="/products?category=Laptops">Laptops</Link>
          <Link to="/products?category=Electronics">Electronics</Link>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
          <span className="footer-note">Prices shown in PKR</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <p>&copy; {new Date().getFullYear()} Rentify. All rights reserved.</p>
          <p>Built with the MERN Stack &middot; University Web Technologies Project</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
