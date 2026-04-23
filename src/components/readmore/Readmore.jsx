import { Link } from 'react-router-dom'
import './Readmore.css'

const Readmore = () => {
  return (
    <>
        <div className="container-main-r pad">
            <div className="container-r">
                <div className="hero-r">
                    <h1>Captain Cook Meal Voucher</h1>
                    <p>Enjoy premium meals at discounted prices.</p>
                    <p className="price">2000 Coins</p>
                    <p className="discount">40% OFF</p>
                </div>
                <div className="section-r">
                    <h3>What You Get</h3>
                    <p>
                    This voucher gives you access to a full meal package including a main dish,
                    drink, and dessert at selected Captain Cook outlets.
                    </p>
                </div>
                <div className="section-r">
                    <h3>Available Locations</h3>
                    <div className="location">Ikeja Branch</div>
                    <div className="location">Yaba Branch</div>
                    <div className="location">Lekki Branch</div>
                </div>
                <Link to="/bookings" className="btn-r rm">Proceed to Booking</Link>
            </div> 
        </div>
    </>
  )
}

export default Readmore