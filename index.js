const express= require('express')
const cors= require('cors')
const dotenv= require('dotenv')
const dbConnection= require('./db/dbConnection')

dotenv.config()

const app= express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({}))

dbConnection()

app.listen(3000, ()=> {
    console.log("Server is listening...")
})