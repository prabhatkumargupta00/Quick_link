const express = require('express')
const generation = require('../controllers/generation.controller')

const router = express.Router();

router.get('/:shortId', generation.generateShortUrl)

module.exports = router