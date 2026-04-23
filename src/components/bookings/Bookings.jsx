import { Link } from 'react-router-dom'
import './Bookings.css'

const Bookings = () => {
  return (
    <div className="container-b pad">
      <div className="form-container-b">
        <h2>Book This Service</h2>
        <p className="form-subtitle-b">Complete the details below to confirm your booking.</p>
        <form>
          <div className="input-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your full name" required />
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@email.com" required />
          </div>
          <div className="input-group">
            <label>Select Location</label>
            <select required>
              <option>Ikeja Branch</option>
              <option>Yaba Branch</option>
              <option>Lekki Branch</option>
            </select>
          </div>
          <div className="input-group">
            <label>Preferred Date</label>
            <input type="date" required />
          </div>
          <Link to="/paid" className="mr">Confirm Booking</Link>
        </form>
      </div>
    </div>
  )
}

export default Bookings
