const express = require('express');
const app = express();

// Delivery/response configurations
const cors = require('cors');
app.use(express.json())

// App envs
const Env = require('./config/env');

// Service helpers
const logger = require('./services/logger')

// APIs and Routes
const HomeAPI = require('./routes/home.api');
const UserAPI = require('./routes/user.api')
const TecnologiesAPI = require("./routes/tecnologies.api");
 
app.use(cors());

app.use('/', HomeAPI());
app.use('/users', UserAPI());
app.use('/tecnologies', TecnologiesAPI());

// Database
const DatabaseConfig = require('./config/database/structures/database.config');
const databaseConfig = DatabaseConfig();

// Database models
const UserDBModel = require('./config/database/structures/models/user.model');
const userDBModel = UserDBModel();

app.listen(Env.KONTAINERHUB_CORE_PORT, async () => {
    await databaseConfig.isConnected().then(() => {
        userDBModel.createTable();
        console.info(`[KontainerHub:::APP] listening on port ${Env.KONTAINERHUB_CORE_PORT}, on ${Env.ENVIRONMENT} environment.`);
    })
});