import './Voucher.css'

const plans = [
  { discount: '15% OFF', title: 'Starter Bundle', coins: '1,000', desc: '5 uses · 30 days validity', action: 'Buy Now' },
  { discount: '40% OFF', title: 'Premium Bundle', coins: '2,000', desc: '12 uses · 60 days validity', action: 'Buy Now', featured: true },
  { discount: '60% OFF', title: 'Power Bundle', coins: '4,000', desc: '30 uses · 90 days validity', action: 'Buy Now' },
]

const Voucher = () => {
  return (
    <div className="container-v">
      <h1>Buy Vouchers</h1>
      <p>Choose a bundle that fits your usage. Pay once, get codes instantly.</p>
      <div className="row-v">
        {plans.map(plan => (
          <div className="voucher-card-v" key={plan.title}>
            <div className="discount">{plan.discount}</div>
            <div className="title">{plan.title}</div>
            <div className="price-label">Price</div>
            <div className="price">{plan.coins} <span className="coins">coins</span></div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{plan.desc}</div>
            <button className="btn">{plan.action}</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Voucher
