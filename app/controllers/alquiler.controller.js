// Importamos db y el modelo de alquiler
const db = require('../models')
const Alquiler = db.alquileres
const Op = db.Sequelize.Op

// Crear y guardar un nuevo Alquiler
exports.create = (req, res) => {
    // Validamos que dentro del request no venga vacio el id_cliente, id_vehiculo o fecha_inicio
    if (!req.body.id_cliente || !req.body.id_vehiculo || !req.body.fecha_inicio) {
        res.status(400).send({
            message: 'Content can not be empty!',
        })
        return
    }

    // Crear un Alquiler
    const alquiler = {
        id_cliente: req.body.id_cliente,
        id_vehiculo: req.body.id_vehiculo,
        fecha_inicio: req.body.fecha_inicio,
        fecha_fin: req.body.fecha_fin,
        precio_diario: req.body.precio_diario,
        total: req.body.total,
        devuelto: req.body.devuelto || false,
    }

    // Guardar el Alquiler en la base de datos
    Alquiler.create(alquiler)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Some error occurred while creating the Alquiler.',
            })
        })
}

// Obtener todos los Alquileres de la base de datos
exports.findAll = (req, res) => {
    const id_cliente = req.query.id_cliente
    var condition = id_cliente ? { id_cliente: { [Op.eq]: id_cliente } } : null

    Alquiler.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Some error occurred while retrieving alquileres.',
            })
        })
}

// Buscar un solo Alquiler por id
exports.findOne = (req, res) => {
    const id = req.params.id

    Alquiler.findByPk(id)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error retrieving Alquiler with id=' + id,
            })
        })
}

// Actualizar un Alquiler por id
exports.update = (req, res) => {
    const id = req.params.id

    Alquiler.update(req.body, {
        where: { id_alquiler: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'Alquiler was updated successfully.',
                })
            } else {
                res.send({
                    message: `Cannot update Alquiler with id=${id}. Maybe Alquiler was not found or req.body is empty!`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error updating Alquiler with id=' + id,
            })
        })
}

// Eliminar un Alquiler por id
exports.delete = (req, res) => {
    const id = req.params.id

    Alquiler.destroy({
        where: { id_alquiler: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'Alquiler was deleted successfully!',
                })
            } else {
                res.send({
                    message: `Cannot delete Alquiler with id=${id}. El alquiler no fue encontrado!`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Could not delete Alquiler with id=' + id,
            })
        })
}

// Eliminar todos los Alquileres de la base de datos
exports.deleteAll = (req, res) => {
    Alquiler.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Alquileres were deleted successfully!` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Some error occurred while removing all alquileres.',
            })
        })
}

// Buscar todos los Alquileres no devueltos
exports.findAllNoDevueltos = (req, res) => {
    Alquiler.findAll({ where: { devuelto: false } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Some error occurred while retrieving alquileres.',
            })
        })
}
