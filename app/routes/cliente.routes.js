module.exports = app => {
    const clientes = require('../controllers/cliente.controller.js')
    var router = require('express').Router()
    // Crear un nuevo Cliente
    router.post('/create/', clientes.create)
    // Obtener todos los Clientes
    router.get('/', clientes.findAll)
    // Obtener todos los Clientes con cierto status
    router.get('/status', clientes.findAllStatus)
    // Obtener un Cliente por id
    router.get('/:id', clientes.findOne)
    // Actualizar un Cliente por id
    router.put('/update/:id', clientes.update)
    // Eliminar un Cliente por id
    router.delete('/delete/:id', clientes.delete)
    // Eliminar todos los Clientes
    router.delete('/delete/', clientes.deleteAll)
    // Registrar el router bajo el endpoint /api/client
    app.use('/api/cliente', router)
}
