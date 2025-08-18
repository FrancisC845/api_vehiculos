module.exports = (sequelize, Sequelize) => {
    const Alquiler = sequelize.define(
        'alquiler',
        {
            fecha_inicio: {
                type: Sequelize.DATE,
            },
            fecha_fin: {
                type: Sequelize.DATE,
            },
            precio_diario: {
                type: Sequelize.DECIMAL(10, 2),
            },
            total: {
                type: Sequelize.DECIMAL(10, 2),
            },
            devuelto: {
                type: Sequelize.BOOLEAN,
                defaultValue: false,
            },
        },
        {
            tableName: 'alquileres',
        },
    )

    return Alquiler
}
