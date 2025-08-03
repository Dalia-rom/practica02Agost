module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        id_estudiante: {
            type: Sequelize.INTEGER,
        },
        id_libro: {
            type: Sequelize.INTEGER,
        },
        fecha_prestamo: {
            type: Sequelize.DATE,
        },
        fecha_devolucion: {
            type: Sequelize.DATE,
        },
    });
    return Prestamo;
}

