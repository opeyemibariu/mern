import { Link } from 'react-router-dom'
import './Readmore.css'

const Readmore = () => {
  return (
    <div className="container-main-r">
      <div className="container-r">
        <div className="hero-r">
          <div className="hero-r-meta">
            <span className="hero-r .discount"></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '8px' }}>
            <h1>Captain Cook Meal Voucher</h1>
            <span className="discount">40% OFF</span>
          </div>
          <p>Enjoy premium meals at discounted prices at any Captain Cook outlet near you.</p>
          <div className="price">2,000 <span>coins</span></div>
        </div>

        <div className="section-r">
          <h3>What You Get</h3>
          <p>
            This voucher gives you access to a full meal package including a main dish,
            drink, and dessert at selected Captain Cook outlets. One code per visit.
          </p>
        </div>

        <div className="section-r">
          <h3>Available Locations</h3>
          <div className="location">Ikeja Branch</div>
          <div className="location">Yaba Branch</div>
          <div className="location">Lekki Branch</div>
        </div>

        <Link to="/bookings" className="btn-r">Proceed to Booking</Link>
      </div>
    </div>
  )
}

export default Readmore
