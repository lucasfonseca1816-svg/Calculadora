const express = require('express');
const router = express.Router();

const multiplicarController = require('../controllers/multiplicarControllers');

router.post('/', multiplicarController.multiplicar);

module.exports = router;