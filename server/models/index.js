const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'campaign_manager',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
    dialect: 'postgres',
    logging: false,
  }
);

const Campaign = sequelize.define('Campaign', {
  name: { type: DataTypes.STRING(255), allowNull: false },
  description: { type: DataTypes.TEXT },
  total_budget: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  daily_budget: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  cpc: { type: DataTypes.DECIMAL(8, 2), allowNull: false },
  status: {
    type: DataTypes.ENUM('active', 'paused', 'completed'),
    allowNull: false,
    defaultValue: 'active',
  },
}, {
  tableName: 'campaigns',
  underscored: true,
});

const Stat = sequelize.define('Stat', {
  impressions: { type: DataTypes.INTEGER, defaultValue: 0 },
  clicks: { type: DataTypes.INTEGER, defaultValue: 0 },
  ctr: { type: DataTypes.DECIMAL(5, 4), allowNull: false, defaultValue: 0 },
}, {
  tableName: 'stats',
  underscored: true,
});

Campaign.hasMany(Stat, { foreignKey: 'campaign_id', as: 'stats', onDelete: 'CASCADE' });
Stat.belongsTo(Campaign, { foreignKey: 'campaign_id', as: 'campaign' });

module.exports = {
  sequelize,
  Campaign,
  Stat,
};


