const { expense } = require('../models')

class ExpenseController {
    static getExpenses(req, res) {
        expense.findAll()
            .then(expenses => {
                res.json(expenses)
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to fetch expenses' })
            })
    }
    static addExpenses(req, res) {
        const { name, total } = req.body

        expense.create({
            name, total
        })
            .then(data => {
                res.json({ status: 200, message: 'success add data', data: data })
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to add expense' })
            })
    }
    static updateExpenses(req, res) {
        const { id } = req.params
        const { name, total } = req.body

        expense.update({
            name, total
        }, {
            where: {
                id
            }
        })
            .then(data => {
                res.json({ status: 200, message: 'success update data', data: data })
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to update expense' })
            })
    }
    static deleteExpenses(req, res) {
        const { id } = req.params

        expense.destroy({
            where: {
                id
            }
        })
            .then(data => {
                res.json({ status: 200, message: 'success delete data', data: data })
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to delete expense' })
            })
    }
}

module.exports = ExpenseController