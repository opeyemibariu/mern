import { useState, useRef, useEffect } from 'react'
import './Header.css'
import { Link, NavLink } from 'react-router-dom'

const Header = ({ openSpider, openSignout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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

          <div className="profile-menu" ref={dropdownRef}>
            <button
              className="avatar-btn"
              onClick={() => setDropdownOpen(prev => !prev)}
              aria-label="Account menu"
            >
              <div className="avatar-circle">O</div>
              <span className="avatar-chevron">{dropdownOpen ? '▲' : '▼'}</span>
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <div className="dropdown-name">Opeyemi Oyeboade</div>
                  <div className="dropdown-plan">✦ Premium</div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span>📊</span> Dashboard
                </Link>
                <Link to="/subs" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span>🎟️</span> My Subs
                </Link>
                <Link to="/voucher" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span>🪙</span> Vouchers
                </Link>
                <a href="#" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span>⚙️</span> Settings
                </a>
                <div className="dropdown-divider" />
                <button
                  className="dropdown-item dropdown-logout"
                  onClick={() => { setDropdownOpen(false); openSignout() }}
                >
                  <span>🚪</span> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
