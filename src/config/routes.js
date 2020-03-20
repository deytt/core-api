const express = require('express')

const app = express();

app.use(cors());

app.listen(3000, () => {
    logger.info(`[CLOUDONTIME:::APP] listening on port ${CLOUD_ON_TIME_PORT}, on ${ENVIRONMENT} environment.`);
});
