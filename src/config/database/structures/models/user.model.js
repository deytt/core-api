const DatabaseConfig = require('../database.config');
const UUID = require('uuid')
const databaseConfig = DatabaseConfig();


const SequelizeTypes = require('sequelize');

const UserDatabaseModel = () => {

    const modelDefinition = async () => {
        const sequelizeClient = await databaseConfig.connect();

        const userTableDefinition = sequelizeClient.define(
            "users",
            {
                registerCode: {
                    field: "register_code",
                    type: SequelizeTypes.UUID,
                    unique: true
                },
                fullName: {
                    field: "full_name",
                    type: SequelizeTypes.STRING,
                },
                email: {
                    field: "email",
                    type: SequelizeTypes.STRING,
                    unique: true,
                    allowNull: false
                },
                confirmed: {
                    field: "confirmed",
                    type: SequelizeTypes.BOOLEAN,
                    default: false
                },
                hash: {
                    field: "hash",
                    type: SequelizeTypes.STRING
                },
                salt: {
                    field: "salt",
                    type: SequelizeTypes.STRING,
                },
                activated: {
                    field: "activated",
                    type: SequelizeTypes.BOOLEAN,
                    defaultValue: true,
                },
                timezone: {
                    field: "timezone",
                    type: SequelizeTypes.STRING,
                    defaultValue: 'UTC',
                },
                blocked: {
                    field: "blocked",
                    type: SequelizeTypes.BOOLEAN,
                    default: false,
                },
                createdAt: {
                    field: "created_at",
                    allowNull: false,
                    type: SequelizeTypes.DATE,
                },
                updatedAt: {
                    field: "updated_at",
                    allowNull: false,
                    type: SequelizeTypes.DATE,
                },
            }
        );

        return userTableDefinition;
    }

    const createTable = async () => {
        const userTableDefinition = await modelDefinition();
        return await userTableDefinition.sync();
    }

    const create = async ({
        registerCode,
        fullName,
        email,
        confirmed,
        hash,
        salt,
        activated,
        timezone,
        blocked,
    }) => {
        const user = await modelDefinition();

        try {
            return await user.create({
                registerCode: UUID.v1(),
                fullName,
                email,
                confirmed,
                hash,
                salt,
                activated,
                timezone,
                blocked,
                createdAt: new Date(),
                updatedAt: new Date(),
            })
        } catch (error) {
            return { error: error.errors[0].message }
        }
    }

    return {
        createTable,
        create,
    }
}

module.exports = UserDatabaseModel;
