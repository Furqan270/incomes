const route = require('express').Router()
const IncomeRoutes = require('./income')
const ExpenseRoutes = require('./expense')

route.get('/', (req, res) => {
    res.json({
        message: 'Home Page'
    })
})

route.use('/income', IncomeRoutes)
route.use('/expense', ExpenseRoutes)

module.exports = route