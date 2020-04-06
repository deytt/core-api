const Express = require("express");
const router = Express.Router();

// Services importations
const TecnologiesService = require("../services/tecnologies.service");

const TecnologiesAPI = () => {

    const tecnologiesService = TecnologiesService();

    router.get("/", (req, res, next) => {
        const availableTecnologies = tecnologiesService.list();
        return res.send(availableTecnologies).status(200);
    })

    return router;
}

module.exports = TecnologiesAPI;
