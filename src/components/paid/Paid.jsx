import './Paid.css'
import { Link } from 'react-router-dom'

const Paid = () => {
  return (
    <div className="container-p">
      <div className="card-p">
        <div className="success-icon-p">🎉</div>
        <h1>You're all set!</h1>
        <p>Your payment was successful. Your service codes will arrive in your inbox within 2 minutes.</p>
        <Link to="/dashboard" className="btn-p">Go to Dashboard</Link>
      </div>
    </div>
  )
}

export default Paid
