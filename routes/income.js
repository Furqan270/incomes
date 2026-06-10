const incomeRoute = require('express').Router()
const IncomeController = require('../controllers/IncomeControllers')

incomeRoute.get('/', IncomeController.getIncomes)
incomeRoute.post('/', IncomeController.addIncomes)
incomeRoute.put('/:id', IncomeController.updateIncomes)
incomeRoute.delete('/:id', IncomeController.deleteIncomes)


module.exports = incomeRoute