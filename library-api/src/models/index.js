// filepath: /library-api/library-api/src/models/index.js
const db = {};

db.Sequelize = require("sequelize");
db.sequelize = new db.Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: "postgres",
});

// Import models
db.Book = require("./book.model.js")(db.sequelize, db.Sequelize);
db.Student = require("./student.model.js")(db.sequelize, db.Sequelize);
db.Loan = require("./loan.model.js")(db.sequelize, db.Sequelize);

// Define relationships
db.Book.belongsToMany(db.Student, { through: db.Loan, foreignKey: "bookId" });
db.Student.belongsToMany(db.Book, { through: db.Loan, foreignKey: "studentId" });

module.exports = db;