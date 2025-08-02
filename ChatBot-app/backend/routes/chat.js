const express = require('express');
const router = express.Router();
const { sendMessageToGPT } = require('../controllers/chatcontroller');

router.post('/', sendMessageToGPT);

module.exports = router;
