const dbConfig = require('../config/db.config.js')

const Sequelize = require('sequelize')

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle,

        ssl: {
            rejectUnauthorized: false,
        },
    },
})

const db = {}

db.Sequelize = Sequelize

db.sequelize = sequelize

db.vehiculos = require('./vehiculo.model.js')(sequelize, Sequelize)
db.clientes = require('./cliente.model.js')(sequelize, Sequelize)
db.alquileres = require('./alquiler.model.js')(sequelize, Sequelize)

db.clientes.hasMany(db.alquileres, { foreignKey: 'id_cliente' })
db.alquileres.belongsTo(db.clientes, { foreignKey: 'id_cliente' })

db.vehiculos.hasMany(db.alquileres, { foreignKey: 'id_vehiculo' })
db.alquileres.belongsTo(db.vehiculos, { foreignKey: 'id_vehiculo' })

module.exports = db
