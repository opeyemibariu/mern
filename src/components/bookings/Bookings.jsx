import { Link } from 'react-router-dom'
import './Bookings.css'

const Bookings = () => {
  return (
    <>
        <div className="container-b pad">
            <div className="form-container-b">
                <h2>Book This Service</h2>
                <form>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" required />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" required />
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
                    {/* <button type="submit">Confirm Booking</button> */}
                    <Link to="/paid" className='mr'>Confirm</Link>
                </form>
            </div>
        </div>
    </>
  )
}

export default Bookings