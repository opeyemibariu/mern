import { useState } from 'react'
import Header from './components/home/Header'
import Content from './components/home/Content'
import Footer from './components/home/Footer'
import Offers from './components/offers/Offers'
import Dashboard from './components/dashboard/Dashboard'
import Subs from './components/subs/Subs'
import Spider from './components/spider/Spider'
import Signout from './components/signout/Signout'
import Voucher from './components/voucher/Voucher'
import Readmore from './components/readmore/Readmore'
import Bookings from './components/bookings/Bookings'
import Paid from './components/paid/Paid'
import Verify from './components/verify/Verify'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [spiderOpen, setSpiderOpen] = useState(false)
  const [signoutOpen, setSignoutOpen] = useState(false)

  return (
    <>
      <Header
        openSpider={() => setSpiderOpen(true)}
        openSignout={() => setSignoutOpen(true)}
      />

      <Routes>
        <Route path='/' element={<Content />} />
        <Route path='/offers' element={<Offers />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/subs' element={<Subs />} />
        <Route path='/voucher' element={<Voucher />} />
        <Route path='/readmore' element={<Readmore />} />
        <Route path='/bookings' element={<Bookings />} />
        <Route path='/paid' element={<Paid />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>

      <Spider isOpen={spiderOpen} onClose={() => setSpiderOpen(false)} />
      <Signout isOpen={signoutOpen} onClose={() => setSignoutOpen(false)} />

      <Footer openSpider={() => setSpiderOpen(true)} />
    </>
  )
}

export default App
