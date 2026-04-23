import { useState, useEffect } from 'react'
import './Signout.css'

const Signout = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState('confirm') // confirm | signing | done

  // Close on ESC key
  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape' && status === 'confirm') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    // Lock body scroll
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose, status])

  if (!isOpen) return null

  const handleSignOut = () => {
    setStatus('signing')
    localStorage.clear()
    
    setTimeout(() => {
      setStatus('done')
    }, 1500)
    
    setTimeout(() => {
      window.location.href = '/'
    }, 3000)
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && status === 'confirm') {
      onClose()
    }
  }

  return (
    <div className="modal-overlay-out" onClick={handleBackdropClick}>
      <div className="card-out">
        <button 
          className="close-x-out" 
          onClick={onClose}
          disabled={status !== 'confirm'}
          aria-label="Close"
        >
          ×
        </button>

        {status === 'confirm' && (
          <>
            <h1>Sign Out</h1>
            <p>Are you sure you want to log out of your account?</p>
            <button className="btn-out logout-out" onClick={handleSignOut}>
              Yes, Sign Out
            </button>
            <button className="btn-out cancel-out" onClick={onClose}>
              Cancel
            </button>
          </>
        )}

        {status === 'signing' && (
          <>
            <h1>Signing you out...</h1>
            <div className="spinner-out"></div>
          </>
        )}

        {status === 'done' && (
          <>
            <h1>Goodbye 👋</h1>
            <div className="bye-out">👋 Bye! See you again.</div>
          </>
        )}
      </div>
    </div>
  )
}

export default Signout