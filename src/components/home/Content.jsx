import './Content.css'
import { Link } from 'react-router-dom'

const categoryIcons = {
  'Food': '🍽️',
  'Auto': '🚗',
  'Cafe': '☕',
  'Cinema': '🎬',
  'Groceries': '🛒',
}

const providers = [
  { name: 'Captain Cook', category: 'Food', rating: '4.8' },
  { name: "Forks & Finger", category: 'Food', rating: '4.6' },
  { name: 'Meemah', category: 'Cafe', rating: '4.9' },
  { name: 'Mama Ruka', category: 'Groceries', rating: '4.7' },
  { name: 'Bintinlaye', category: 'Food', rating: '4.5' },
  { name: 'Price Mart', category: 'Groceries', rating: '4.8' },
]

const categories = ['Food', 'Auto', 'Cafe', 'Cinema', 'Groceries']

const Main = () => {
  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-badge">No more payment anxiety</div>
          <h1 className="hero-title">
            Prepay. Get codes.<br />
            <span>Show up and enjoy.</span>
          </h1>
          <p className="hero-sub">
            Buy service bundles from your favourite providers. Receive single-use codes by email. 
            No cash, no card, no network failure at the counter.
          </p>
          <div className="hero-actions">
            <Link to="/offers" className="btn-primary">Browse Offers</Link>
            <Link to="/dashboard" className="btn-ghost">My Dashboard →</Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">500+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">50+</span>
              <span className="stat-label">Providers</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">99.9%</span>
              <span className="stat-label">Uptime</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="code-card">
            <div className="code-card-header">
              <div className="cc-dot"></div>
              <span>Captain Cook</span>
            </div>
            <div className="code-card-code">AUTH-7X2K9</div>
            <div className="code-card-footer">Valid · 1 use remaining</div>
          </div>
          <div className="code-card code-card-back">
            <div className="code-card-header">
              <div className="cc-dot cc-dot-cafe"></div>
              <span>Meemah Cafe</span>
            </div>
            <div className="code-card-code">CAFE-4B8M2</div>
            <div className="code-card-footer">Valid · 3 uses remaining</div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-inner">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <Link to="/offers" className="see-all">See all →</Link>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link to="/offers" key={cat} className="category-chip">
                <span className="cat-icon">{categoryIcons[cat]}</span>
                <span>{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section-alt">
        <div className="section-inner">
          <div className="section-header">
            <h2>Top Providers</h2>
            <Link to="/offers" className="see-all">View all →</Link>
          </div>
          <div className="providers-grid">
            {providers.map(p => (
              <Link to="/offers" key={p.name} className="provider-card">
                <div className="provider-avatar">
                  {p.name.charAt(0)}
                </div>
                <div className="provider-info">
                  <div className="provider-name">{p.name}</div>
                  <div className="provider-meta">
                    <span className="provider-category">{categoryIcons[p.category]} {p.category}</span>
                    <span className="provider-rating">⭐ {p.rating}</span>
                  </div>
                </div>
                <span className="provider-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="section-inner">
          <h2 className="hiw-title">How it works</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Browse &amp; pick</h3>
              <p>Explore providers and choose a bundle that fits your routine and budget.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Pay once</h3>
              <p>Pay upfront in Naira for the bundle. No recurring charges, no surprises.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Get codes</h3>
              <p>Single-use codes land in your inbox within minutes of purchase.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h3>Show &amp; go</h3>
              <p>Present your code at the counter. Provider scans it. Done in under 10 seconds.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-mark">S</div>
              <span className="logo-text"><span>Sub</span>forme</span>
            </div>
            <p className="footer-tagline">Prepay. Get codes. Show up and enjoy.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Product</h4>
              <Link to="/offers">Browse Offers</Link>
              <Link to="/subs">My Subscriptions</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/voucher">Buy Vouchers</Link>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">Resend Codes</a>
              <a href="#">Report Issue</a>
            </div>
            <div className="footer-col">
              <h4>Newsletter</h4>
              <p className="newsletter-text">Get updates on new providers and offers.</p>
              <div className="newsletter-form">
                <input type="email" placeholder="you@email.com" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Subforme™ 2026. All rights reserved.</span>
          <span>Made with care for everyday people.</span>
        </div>
      </footer>
    </>
  )
}

export default Main
