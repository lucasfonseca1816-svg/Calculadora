const express = require('express');
const router = express.Router();

const dividirController = require('../controllers/dividirControllers');

router.post('/', dividirController.dividir);

module.exports = router;