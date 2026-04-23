import './Footer.css'
import { Link } from 'react-router-dom'

const Footer = ({ openSpider }) => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <div className="logo-mark">S</div>
            <span className="logo-text"><span>Sub</span>forme</span>
          </Link>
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
        <div className="footer-bottom-right">
          <span>Made with care for everyday people.</span>
          <button className="spider-egg" onClick={openSpider} title="You found it 🕷️">
            🕷️
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
