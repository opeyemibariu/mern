import './Offers.css'
import { Link } from 'react-router-dom'

const providers = [
  { name: 'Captain Cook', category: 'Food', emoji: '🍽️', from: '₦2,500' },
  { name: 'Meemah Cafe', category: 'Cafe', emoji: '☕', from: '₦1,200' },
  { name: "Forks & Finger", category: 'Food', emoji: '🍽️', from: '₦1,800' },
  { name: 'Mama Ruka', category: 'Groceries', emoji: '🛒', from: '₦3,500' },
  { name: 'Bintinlaye', category: 'Food', emoji: '🍽️', from: '₦1,500' },
  { name: 'Price Mart', category: 'Groceries', emoji: '🛒', from: '₦4,000' },
]

const Offers = () => {
  return (
    <div className="container-o">
      <h1 className="page-title-o">Browse Offers</h1>
      <div className="category-bar-o">
        <span className="category-label-o">Filter:</span>
        <div className="category-o active">All</div>
        <div className="category-o">Food</div>
        <div className="category-o">Cafe</div>
        <div className="category-o">Groceries</div>
        <div className="category-o">Auto</div>
        <div className="category-o">Cinema</div>
      </div>
      <div className="grid-o">
        {providers.map(p => (
          <div className="card-o" key={p.name}>
            <div className="card-img-o">{p.emoji}</div>
            <div className="card-body-o">
              <div className="card-name-o">{p.name}</div>
              <div className="card-category-o">{p.category}</div>
            </div>
            <div className="card-footer-o">
              <span className="card-price-o">Bundles from {p.from}</span>
              <Link to="/readmore" className="card-cta-o">View Deal</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Offers
