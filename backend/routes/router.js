const express = require('express')
const router = express.Router()
const asyncWrapper = require('../middleware/async')

router.post('/auth/login', asyncWrapper(async (req, res) => {
    const { email, password } = req.body
    res.json({ message: 'Login endpoint - connect to DB', email })
}))

router.post('/auth/register', asyncWrapper(async (req, res) => {
    const { name, email, password } = req.body
    res.json({ message: 'Register endpoint - connect to DB', email })
}))

router.post('/auth/vendor-login', asyncWrapper(async (req, res) => {
    const { username, password } = req.body
    res.json({ message: 'Vendor login endpoint - connect to DB', username })
}))

module.exports = router
