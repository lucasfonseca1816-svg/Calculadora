const express = require('express');
const router = express.Router();

const calculadoraController = require('../controllers/calculadoraControllers');

router.post('/', calculadoraController.somar);

module.exports = router;
