const Envs = {
    KONTAINERHUB_CORE_PORT: process.env.PORT,
    KONTAINERHUB_CORE_LOG_LEVEL: process.env.LOG_LEVEL,
    ENVIRONMENT: process.env.ENVIRONMENT,

    // Database variables
    DB_NAME: process.env.DB_NAME,
    DB_USER: process.env.DB_USER,
    DB_PASS: process.env.DB_PASS,
    DB_PORT: process.env.DB_PORT,
    DB_HOST: process.env.DB_HOST,
}

module.exports = Envs;
