const ExpenseRoutes = require('express').Router()
const ExpenseController = require('../controllers/ExpenseControllers')

ExpenseRoutes.get('/', ExpenseController.getExpenses)
ExpenseRoutes.post('/', ExpenseController.addExpenses)
ExpenseRoutes.put('/:id', ExpenseController.updateExpenses)
ExpenseRoutes.delete('/:id', ExpenseController.deleteExpenses)

module.exports = ExpenseRoutes