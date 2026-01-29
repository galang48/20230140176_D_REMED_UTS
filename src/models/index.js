const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const db = {};
db.sequelize = sequelize;

db.Book = require("./book")(sequelize, DataTypes);
db.BorrowLog = require("./borrowLog")(sequelize, DataTypes);

// Relasi (opsional tapi bagus)
db.Book.hasMany(db.BorrowLog, { foreignKey: "bookId" });
db.BorrowLog.belongsTo(db.Book, { foreignKey: "bookId" });

module.exports = db;
