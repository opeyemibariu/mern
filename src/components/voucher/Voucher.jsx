import './Voucher.css'

const Voucher = () => {
  return (
    <>
        <div className="container-v">
            <h1>Buy Voucher</h1>
            <div className="row-v">
                <div className="voucher-card-v">
                    <div className="discount">40% OFF</div>
                    <div className="title">Premium Voucher</div>
                    <div className="price-label">Price</div>
                    <div className="price">2000 <span className="coins">coins</span></div>
                    <button className="btn">BUY</button>
                </div>
                <div className="voucher-card-v">
                    <div className="discount">15% OFF</div>
                    <div className="title">Regular Voucher</div>
                    <div className="price-label">Price</div>
                    <div className="price">1000 <span className="coins">coins</span></div>
                    <button className="btn">Redeem</button>
                </div>
                <div className="voucher-card-v">
                    <div className="discount">60% OFF</div>
                    <div className="title">Premium Voucher</div>
                    <div className="price-label">Price</div>
                    <div className="price">4000 <span className="coins">coins</span></div>
                    <button className="btn">BUY</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Voucher