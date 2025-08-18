module.exports = app => {
    const alquileres = require('../controllers/alquiler.controller.js')
    var router = require('express').Router()
    // Crear un nuevo Alquiler
    router.post('/create/', alquileres.create)
    // Obtener todos los Alquileres
    router.get('/', alquileres.findAll)
    // Obtener todos los Alquileres con cierto status
    router.get('/status', alquileres.findAllStatus)
    // Obtener un Alquiler por id
    router.get('/:id', alquileres.findOne)
    // Actualizar un Alquiler por id
    router.put('/update/:id', alquileres.update)
    // Eliminar un Alquiler por id
    router.delete('/delete/:id', alquileres.delete)
    // Eliminar todos los Alquileres
    router.delete('/delete/', alquileres.deleteAll)
    // Registrar el router bajo el endpoint /api/rent
    app.use('/api/renta', router)
}
