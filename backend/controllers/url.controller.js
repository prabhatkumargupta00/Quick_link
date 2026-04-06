const { nanoid } = require('nanoid')
const urlModel = require('../models/url.model')


async function GenerateNewShortURL(req,res){

    const body = req.body;
    if(!body.url){
        return res.status(400).json({
            error : "url is required."
        })
    }
    const redirectURL = body.url;
    
    const shortId = nanoid(8);
    const urlShorted = await urlModel.create({
        shortId,
        redirectURL,
        visitedHistory: []
    })
    return res.status(200).json({
        urlShorted,
        message : "Url shorted successfully."
    })

}

async function handleAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await urlModel.findOne({shortId})
    return res.json({
        totalClicks: result.visitedHistory.length, 
        Analytics : result.visitedHistory
    })
}
    
module.exports = {
    GenerateNewShortURL,
    handleAnalytics
}
