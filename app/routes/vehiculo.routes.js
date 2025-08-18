module.exports = app => {
    const vehiculos = require('../controllers/vehiculo.controller.js')
    var router = require('express').Router()
    // Create a new Client
    router.post('/create/', vehiculos.create)
    // Retrieve all Client
    router.get('/', vehiculos.findAll)
    // Retrieve all published Client
    router.get('/status', vehiculos.findAllStatus)
    // Retrieve a single Client with id
    router.get('/:id', vehiculos.findOne)
    // Update a Client with id
    router.put('/update/:id', vehiculos.update)
    // Delete a Client with id
    router.delete('/delete/:id', vehiculos.delete)
    // Delete all Cliente
    router.delete('/delete/', vehiculos.deleteAll)
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use('/api/vehiculo', router)
}
