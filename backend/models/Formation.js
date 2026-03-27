import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Formation = sequelize.define('Formation', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  date: { type: DataTypes.DATE },
  imageUrl: { type: DataTypes.STRING },
  createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'formations',
  timestamps: false
});

export default Formation;