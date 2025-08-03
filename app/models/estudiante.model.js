module.exports = (sequelize, Sequelize) => {
  const Estudiante = sequelize.define("estudiantes", {
    nombre: {
            type: Sequelize.STRING,
  },
    carnet: {
            type: Sequelize.STRING,
  },
    correo: {
            type: Sequelize.STRING,
  },
    });
    return Estudiante;
};
