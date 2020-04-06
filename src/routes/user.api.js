const express = require('express');
const router = express.Router();

// User service importation
const UserService = require('../services/user.service');
const userService = UserService();

const UserAPI = () => {
  router.post('/', async (req, res, next) => {

    const { fullName, email, password } = req.body;
    const user = await userService.create({ fullName, email, password })

    return res.send(user).status(201);
  })

  router.post('/login', async (req, res, next) => {
    const { email, password } = req.body;
    const user = await userService.authenticate({ email, password });

    return res.send(user).status(200);
  })

  return router;
}

module.exports = UserAPI;
