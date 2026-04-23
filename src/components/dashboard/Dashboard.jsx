import './Dashboard.css'

const Dashboard = () => {
  return (
    <div className="container-main-d">
      <div className="header-d">
        <div className="profile-d">
          <div className="avatar-d">O</div>
        </div>
        <div className="settings-btn">⚙️</div>
      </div>

      <div className="user-info-d">
        <h1>Opeyemi Oyeboade</h1>
        <p>Member since January 2024</p>
      </div>

      <div className="plan-badge-d">
        ✦ Premium Plan &nbsp;<span>· Active</span>
      </div>

      <div className="section-d">
        <h2>Cart</h2>
        <div className="scroll-row-d">
          <div className="card-d">
            <div className="card-title-d">Meal Voucher</div>
            <div className="card-sub-d">2,000 coins</div>
          </div>
        </div>
      </div>

      <div className="section-d">
        <h2>Wishlist</h2>
        <div className="scroll-row-d">
          <div className="card-d">
            <div className="card-title-d">Hair Styling</div>
            <div className="card-sub-d">Saved</div>
          </div>
        </div>
      </div>

      <div className="section-d">
        <div className="subs-header-d">
          <h3>Active Subs</h3>
          <a href="#" className="cta-d">View All →</a>
        </div>
        <div className="scroll-row-d">
          <div className="card-d">
            <div className="card-title-d">Captain Cook</div>
            <div className="card-sub-d active-d">● Active</div>
          </div>
          <div className="card-d">
            <div className="card-title-d">Spa Premium</div>
            <div className="card-sub-d warning-d">⚠ Expires soon</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
