const express = require('express')
const app = express()
const cors = require('cors')
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const routes = require('./routes')
app.use(routes)

app.listen(PORT, () => {
    console.log("app berjalan di port " + PORT)
})