const { income } = require('../models')

class IncomeController {
    static async getIncomes(req, res) {
        income.findAll()
            .then(incomes => {
                res.json(incomes)
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to fetch incomes' })
            })
    }
    static async addIncomes(req, res) {
        const { name, total } = req.body

        income.create({
            name, total
        })
            .then(data => {
                res.json({ status: 200, message: 'success add data', data: data })
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to add income' })
            })
    }
    static async updateIncomes(req, res) {
        const { id } = req.params
        const { name, total } = req.body

        income.update({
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
                res.status(500).json({ message: err.message || 'Failed to update income' })
            })
    }
    static deleteIncomes(req, res) {
        const { id } = req.params

        income.destroy({
            where: {
                id
            }
        })
            .then(data => {
                res.json({ status: 200, message: 'success delete data', data: data })
            })
            .catch(err => {
                res.status(500).json({ message: err.message || 'Failed to delete income' })
            })
    }
}

module.exports = IncomeController