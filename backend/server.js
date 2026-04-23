const express = require('express')
const path = require('path')
const app = express()

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())

const views = (file) => path.resolve(__dirname, 'views', file)

app.get('/', (req, res) => res.sendFile(views('landing.html')))
app.get('/login', (req, res) => res.sendFile(views('login.html')))
app.get('/vendor-login', (req, res) => res.sendFile(views('login2.html')))
app.get('/register', (req, res) => res.sendFile(views('register.html')))
app.get('/vendor-dashboard', (req, res) => res.sendFile(views('vendorD.html')))
app.get('/faqs', (req, res) => res.sendFile(views('faqs.html')))
app.get('/providers', (req, res) => res.sendFile(views('providers.html')))

const router = require('./routes/router')
app.use('/api/v1', router)

const PORT = process.env.PORT || 8000
app.listen(PORT, () => {
    console.log(`Subforme backend running on port ${PORT}`)
})
