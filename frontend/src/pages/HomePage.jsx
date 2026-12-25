import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

const CATEGORIES = [
  {
    name: "Cameras",
    subtitle: "Mirrorless & 4K gear",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    name: "Gaming Consoles",
    subtitle: "PS5 & portable play",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <line x1="6" y1="12" x2="10" y2="12" />
        <line x1="8" y1="10" x2="8" y2="14" />
        <line x1="15" y1="13" x2="15.01" y2="13" />
        <line x1="18" y1="11" x2="18.01" y2="11" />
        <rect x="2" y="6" width="20" height="12" rx="6" />
      </svg>
    ),
  },
  {
    name: "Laptops",
    subtitle: "Coding & editing rigs",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M2 19h20" />
      </svg>
    ),
  },
  {
    name: "Electronics",
    subtitle: "Audio & tablets",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    name: "Other",
    subtitle: "Drones & projectors",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
];

function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadFeatured() {
      try {
        const data = await getProducts("All");
        if (isMounted) {
          setFeatured(data.slice(0, 4));
        }
      } catch {
        // Keep homepage graceful if backend or DB is offline
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadFeatured();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Affordable Tech Rentals in Pakistan
            </span>

            <h1>
              Rent premium tech,
              <br />
              <span className="text-accent">only when you need it.</span>
            </h1>

            <p className="hero-subtitle">
              Skip the heavy upfront cost. Rent cameras, gaming consoles,
              laptops, and creator gear at transparent daily PKR rates with
              instant online booking.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                Browse Catalog
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link to="/register" className="btn btn-outline btn-lg">
                Create Free Account
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <strong>10+</strong>
                <span>Curated Devices</span>
              </div>
              <div className="hero-stat">
                <strong>PKR 1,500</strong>
                <span>Starting / day</span>
              </div>
              <div className="hero-stat">
                <strong>100%</strong>
                <span>Flexible Duration</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src="/images/hero-gear.jpg"
                alt="Cameras, laptop, headphones, and gaming gear available for rent on Rentify"
                className="hero-image"
              />
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <div>
                <strong>Quality Checked</strong>
                <span>Ready for pickup &amp; use</span>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <div>
                <span className="floating-label">Daily rates from</span>
                <strong>PKR 1,500 / day</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Browse by Category</h2>
              <p className="section-subtitle">
                Pick a category to explore available gear ready to rent today.
              </p>
            </div>
            <Link to="/products" className="section-link">
              View all gear &rarr;
            </Link>
          </div>

          <div className="category-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <span className="category-icon" aria-hidden="true">
                  {category.icon}
                </span>
                <h3>{category.name}</h3>
                <p>{category.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 className="section-title">Popular Rentals</h2>
              <p className="section-subtitle">
                Student and creator favorites with simple daily PKR pricing.
              </p>
            </div>
            <Link to="/products" className="section-link">
              Explore all products &rarr;
            </Link>
          </div>

          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4].map((skeleton) => (
                <div key={skeleton} className="product-skeleton" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Catalog loading soon</h3>
              <p>Visit the products page to view all available rental items.</p>
              <Link to="/products" className="btn btn-primary btn-sm">
                Open Catalog
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-center-header">
            <h2 className="section-title">How Rentify Works</h2>
            <p className="section-subtitle">
              Rent the gear you need in four straightforward steps.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <h3>Browse Products</h3>
              <p>
                Filter cameras, laptops, consoles, and accessories with clear
                daily PKR pricing.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <h3>Select Duration</h3>
              <p>
                Pick how many days and units you need and see your exact total
                calculated instantly.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <h3>Review Your Cart</h3>
              <p>
                Your cart stays saved automatically in your browser even if you
                refresh the page.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">04</span>
              <h3>Confirm &amp; Track</h3>
              <p>
                Sign in, place your rental order, and view your full history
                inside My Orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section section-cta-wrap">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Ready for your next project or weekend?</h2>
              <p>
                Create a free account in seconds and start booking equipment at
                student-friendly PKR rates.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/products" className="btn btn-light btn-lg">
                Start Renting
              </Link>
              <Link to="/register" className="btn btn-cta-outline btn-lg">
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
