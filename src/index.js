const express = require('express');

// Delivery/response configurations
const cors = require('cors');

// App envs
const Env = require('./config/env');

// Service helpers
const logger = require('./services/logger')

// APIs and Routes
const HomeAPI = require('./routes/home.api');

const app = express();

app.use(cors());

app.use('/', HomeAPI());

app.listen(Env.KONTAINERHUB_CORE_PORT, () => {
    logger.info(`[CLOUDONTIME:::APP] listening on port ${Env.KONTAINERHUB_CORE_PORT}, on ${Env.ENVIRONMENT} environment.`);
});