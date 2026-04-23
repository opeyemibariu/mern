import './Offers.css'
import { Link } from 'react-router-dom'

const providers = [
  { name: 'Captain Cook', category: 'Food', emoji: '🍽️', from: '500 coins' },
  { name: 'Meemah Cafe', category: 'Cafe', emoji: '☕', from: '300 coins' },
  { name: "Forks & Finger", category: 'Food', emoji: '🍽️', from: '400 coins' },
  { name: 'Mama Ruka', category: 'Groceries', emoji: '🛒', from: '800 coins' },
  { name: 'Bintinlaye', category: 'Food', emoji: '🍽️', from: '350 coins' },
  { name: 'Price Mart', category: 'Groceries', emoji: '🛒', from: '600 coins' },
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
              <span className="card-price-o">From {p.from}</span>
              <Link to="/readmore" className="card-cta-o">View Deal</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Offers
