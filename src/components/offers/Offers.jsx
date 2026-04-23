import './Offers.css'
import { Link }from 'react-router-dom'

const Offers = () => {
  return (
    <>
        <div className="container-o">
            <div className="category-bar-o">
                <div className="category-title-o">CATEGORY:</div>
                <div className="categories-o">
                    <div className="category-o active">Food</div>
                    <div className="category-o">Cafe</div>
                    <div className="category-o">Groceries</div>
                    <div className="category-o">More</div>
                </div>
            </div>
            <div className="grid-o">
                <div className="card-o">
                    <div className="card-header">Captain Cook</div>
                    <div className="card-body">CC</div>
                    <div className="card-footer">Read More</div>
                </div>
                <div className="card-o">
                    <div className="card-header">Captain Cook</div>
                    <div className="card-body">CC</div>
                    <div className="card-footer"><Link to='/readmore' className='rm'>Read More</Link></div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Offers