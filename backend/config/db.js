import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('africa_admin', 'adminuser', 'motdepasse123', {
  host: '76.13.37.17',
  dialect: 'mysql',
  logging: false,
  port: 3306,
});

export default sequelize;