const express = require('express')
const urlController = require("../controllers/url.controller")


const router = express.Router();

// to generate a short url
router.post('/', urlController.GenerateNewShortURL)

// to get analytical details like no. of clicks 
router.get('/analytics/:shortId',urlController.handleAnalytics)



module.exports = router