import './Verify.css'

const Verify = () => {
    function verify() {
        const auth = document.getElementById('auth').value.trim();
        const service = document.getElementById('service').value.trim();
        const result = document.getElementById('result');
        if (!auth || !service) {
            result.style.display = 'block';
            result.classNameName = 'result invalid';
            result.innerText = '❌ Please fill both fields';
            return;
        }
        // Dummy validation (replace with backend call)
        if (auth === "AUTH123" && service === "SERV456") {
            result.style.display = 'block';
            result.classNameName = 'result valid';
            result.innerText = '✅ Valid - Ready to use';
        } else {
            result.style.display = 'block';
            result.classNameName = 'result invalid';
            result.innerText = '❌ Invalid code';
        }
    }
    return (
        <>
            <div className="container-main-ve pad">
                <div className="container-ve">
                    <h2>Verify Voucher</h2>
                    <div className="input-group">
                        <label>Auth Code</label>
                        <input type="text" id="auth" placeholder="Enter auth code" />
                    </div>
                    <div className="input-group">
                        <label>Service Code</label>
                        <input type="text" id="service" placeholder="Enter service code" />
                    </div>
                    <button onClick={verify}>Verify</button>
                    <div id="result" className="result"></div>
                </div>
            </div>
        </>
    )
}

export default Verify