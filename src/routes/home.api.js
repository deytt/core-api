const express = require('express');
const router = express.Router()

const HomeAPI = () => {
    router.get('/', (req, res, next) => {
        return res.send({message: 'Home'});
    })

    return router;
}

module.exports = HomeAPI;
