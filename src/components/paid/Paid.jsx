import './Paid.css'
import { Link } from 'react-router-dom'

const Paid = () => {
  return (
    <div className="container-p">
        <div className="bg-text-p">Sfm</div>
        <div className="card-p">
            <h1>Thanks for subscribing 🎉</h1>
            <p>Your payment was successful. You can now enjoy your service.</p>
            <Link to="/dashboard" className="btn-p">Go to Dashboard</Link>
        </div>
    </div>
  )
}

export default Paid