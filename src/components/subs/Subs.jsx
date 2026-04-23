import './Subs.css'
import { Link } from 'react-router-dom'

const Subs = () => {
  function toggle(btn) {
    const codes = btn.parentElement.querySelectorAll('.code-s')
    codes.forEach(c => {
      c.style.filter = c.style.filter === 'none' ? 'blur(6px)' : 'none'
    })
    btn.textContent = btn.textContent === 'Reveal' ? 'Hide' : 'Reveal'
  }

  return (
    <div className="container-main-s">
      <div className="verify-card-s">
        <div>
          <h3>Verify a Service Code</h3>
          <p>Check a voucher's validity before presenting it at the counter.</p>
        </div>
        <Link to="/verify" className="verify-btn-s">Verify Now →</Link>
      </div>

      <div className="section-s">
        <h2>Active Subscriptions</h2>
        <div className="row-s">
          <div className="card-s">
            <div className="card-title-s">Captain Cook</div>
            <div className="status-s active-s">● Active</div>
            <div className="code-s">AUTH-12345</div>
            <div className="code-s">SERV-67890</div>
            <button className="btn-s" onClick={e => toggle(e.currentTarget)}>Reveal</button>
          </div>
          <div className="card-s">
            <div className="card-title-s">Spa Premium</div>
            <div className="status-s active-s">● Active</div>
            <div className="code-s">AUTH-22222</div>
            <div className="code-s">SERV-99999</div>
            <button className="btn-s" onClick={e => toggle(e.currentTarget)}>Reveal</button>
          </div>
        </div>
      </div>

      <div className="section-s">
        <h2>Expired Subscriptions</h2>
        <div className="row-s">
          <div className="card-s">
            <div className="card-title-s">Gym Access</div>
            <div className="status-s expired-s">✕ Expired</div>
            <div className="code-s">AUTH-55555</div>
            <div className="code-s">SERV-11111</div>
            <button className="btn-s" onClick={e => toggle(e.currentTarget)}>Reveal</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Subs
