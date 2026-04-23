import './Verify.css'

const Verify = () => {
  function verify() {
    const auth = document.getElementById('auth').value.trim()
    const service = document.getElementById('service').value.trim()
    const result = document.getElementById('result')

    if (!auth || !service) {
      result.style.display = 'block'
      result.className = 'result invalid'
      result.innerText = '⚠ Please fill in both fields'
      return
    }

    if (auth === 'AUTH123' && service === 'SERV456') {
      result.style.display = 'block'
      result.className = 'result valid'
      result.innerText = '✓ Valid — Ready to use'
    } else {
      result.style.display = 'block'
      result.className = 'result invalid'
      result.innerText = '✕ Invalid code — please check and try again'
    }
  }

  return (
    <div className="container-main-ve">
      <div className="container-ve">
        <h2>Verify Voucher</h2>
        <p className="verify-subtitle">Enter your codes to confirm validity before use.</p>
        <div className="input-group">
          <label>Auth Code</label>
          <input type="text" id="auth" placeholder="e.g. AUTH-12345" />
        </div>
        <div className="input-group">
          <label>Service Code</label>
          <input type="text" id="service" placeholder="e.g. SERV-67890" />
        </div>
        <button onClick={verify}>Verify Code</button>
        <div id="result" className="result"></div>
      </div>
    </div>
  )
}

export default Verify
