//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // usamos el sequelize.defina para "definir" el nombre de la entity en la BD, en este caso "cliente"
    // Usamos type.Sequelize para definir el tipo de datos de cada atributo de la entidad
    const Vehiculo = sequelize.define('vehiculo', {
        marca: {
            type: Sequelize.STRING(50),
        },
        modelo: {
            type: Sequelize.STRING(50),
        },
        anio: {
            type: Sequelize.INTEGER,
        },
        tipo: {
            type: Sequelize.STRING(30),
        },

        matricula: {
            type: Sequelize.STRING(15),
            unique: true,
        },

        disponible: {
            type: Sequelize.BOOLEAN,
            defaultValue: true,
        },
    })
    return Vehiculo
}
