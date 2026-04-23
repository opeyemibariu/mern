import './Header.css'
import { Link, NavLink } from 'react-router-dom'

const Header = ({ openSpider, openSignout }) => {
  return (
    <div className="header-wrapper">
      <div className="header-inner">
        <Link to="/" className="logo-link">
          <div className="logo-mark">S</div>
          <span className="logo-text"><span>Sub</span>forme</span>
        </Link>

        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/offers" className={({ isActive }) => isActive ? 'active' : ''}>Offers</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
          <NavLink to="/subs" className={({ isActive }) => isActive ? 'active' : ''}>Subs</NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/voucher" className="coins-badge">
            <span className="coins-icon">🪙</span>
            <span>0 coins</span>
          </Link>
          <div className="disappear-me">
            <button className="logout-btn" onClick={openSignout}>Log out</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
