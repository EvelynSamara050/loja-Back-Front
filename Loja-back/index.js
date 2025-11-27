const express = require('express')
const cors = require('cors')
const mysql = require('mysql')

const app = express()
app.use(cors())
const port = 3000

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'loja'
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

//Lista de produtos
const produtos = [
    { id: 1, nome: "Notebook Lenovo", preco: 3500, quantidade: 10},
    { id: 2, nome: "Mouse sem fio", preco: 80, quantidade: 15},
    { id: 3, nome: "Teclado Mecânico", preco: 250, quantidade: 20 }
]
app.get('/', (req, res) => {
  res.redirect('/produtos')
})
app.get('/produtos', (req, res) => {
    res.json(produtos)
})
app.get('/produtos/:id', (req, res) => {
    const id = +req.params.id //pega a valor do 'id' passado na requisição
    if (id >= 0) {
        /* Anda no array de produtos e comparar o 'id'de cada produt com o id pedido 
           na requisição. Se encontrar, devolve o produto. Caso contrário, devolve undefined */
        const prod = produtos.find(p => p.id === id)
        if (prod) {
            res.json(prod)
        } else {
            res.json({})
        }
    } else {
        res.json({})
    }
})
app.get('/produtos/:id/preco', (req, res) => {
    const id = +req.params.id //pega a valor do 'id' passado na requisição
    if (id >= 0) {
        /* Anda no array de produtos e comparar o 'id'de cada produt com o id pedido 
           na requisição. Se encontrar, devolve o produto. Caso contrário, devolve undefined */
        const prod = produtos.find(p => p.id === id)
        if (prod) {
            res.json(prod.preco)
        } else {
            res.json({})
        }
    } else {
        res.json({})
    }
})
