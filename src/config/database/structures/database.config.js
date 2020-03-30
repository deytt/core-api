const { Sequelize } = require('sequelize');
const env = require('../../env');
const logger = require('../../../services/logger');

// Models
// const UserDatabaseModel = require('./models/user.model');
// const userDatabaseModel = UserDatabaseModel();

const Database = () => {

  let sequelizeClient = null;

  const connect = async () => {
    sequelizeClient = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASS, {
      host: "postgres",
      port: env.DB_PORT,
      dialect: 'postgres'
    });

    try {
      await isConnected();
      return sequelizeClient;
    } catch (error) {
      logger.error("Can't connect with database", error);
    }
  }

  const isConnected = async () => {
    try {
      await sequelizeClient.authenticate()
      return true;
    } catch (error) {
      logger.error("Fail to connect with the database", error)
      return false;
    }
  }

  return {
    connect,
    isConnected,
    sequelizeClient,
  }
}

module.exports = Database;
