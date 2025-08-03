// filepath: /library-api/library-api/src/models/loan.model.js
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

class Loan extends Model {}

Loan.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  bookId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  loanDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  returnDate: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Loan',
});

// Associations
Loan.associate = (models) => {
  Loan.belongsTo(models.Book, {
    foreignKey: 'bookId',
    as: 'book',
  });
  Loan.belongsTo(models.Student, {
    foreignKey: 'studentId',
    as: 'student',
  });
};

module.exports = Loan;