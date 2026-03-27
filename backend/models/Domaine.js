import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Domaine = sequelize.define('Domaine', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
}, {
  tableName: 'domaines',
  timestamps: false
});

export default Domaine;