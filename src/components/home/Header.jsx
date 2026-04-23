import './Header.css'
import { Link, NavLink } from 'react-router-dom'

const Header = ({ openSpider, openSignout }) => { // add openSignout prop
  return (
    <>
        <div className="line1" id="pad-special">
            <div>
                <div><p className="logo"><span>Sub</span><span>for</span><span>me</span></p></div>
            </div>
            <div>
                <p>migrate<br/>to<br/>premium</p>
            </div>
        </div>
        <div className="line2">
            <div className="over-the-nav pad">
                {/* hid the game button */}
                <div className="spider-container disappear-me">
                    <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* <!-- Body --> */}
                        <circle cx="20" cy="22" r="6" fill="#f00"/>
                        <circle cx="20" cy="14" r="4" fill="#f00"/>
                        {/* <!-- Legs left --> */}
                        <path d="M 16 18 Q 8 12 4 14" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 16 20 Q 6 18 2 22" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 16 22 Q 6 26 2 30" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 16 24 Q 8 30 4 34" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        {/* <!-- Legs right --> */}
                        <path d="M 24 18 Q 32 12 36 14" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 24 20 Q 34 18 38 22" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 24 22 Q 34 26 38 30" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 24 24 Q 32 30 36 34" stroke="#f00" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span className='playy' onClick={openSpider}>
                        play&nbsp;
                    </span>
                </div>
                <div className="entire-nav pad">
                    <div>
                        <nav>
                            <ul>
                                <li><NavLink to="/" end className={({ isActive }) => `rm ${isActive ? 'active' : ''}`}>Home</NavLink></li>
                                <li><NavLink to="/offers" className={({ isActive }) => `rm ${isActive ? 'active rm' : ''}`}>Offers</NavLink></li>
                                <li><NavLink to="/dashboard" className={({ isActive }) => `rm ${isActive ? 'active' : ''}`}>Dashboard</NavLink></li>
                                <li><NavLink to="/subs" className={({ isActive }) => `rm ${isActive ? 'active' : ''}`}>Subs</NavLink></li>
                            </ul>
                        </nav>
                        <div className="liner">
                        </div>
                        <Link to='/voucher' className='rm'><p className="coins">coins: 0</p></Link>
                    </div>
                    
                </div>
                {/* hid the logout button */}
                <div className="sign-out disappear-me">
                    <button className='logout-btn' id='rm' onClick={openSignout}>logout</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Header