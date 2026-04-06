const urlModel = require('../models/url.model')

// to redirect the user to original url
const generateShortUrl =  async (req, res) => {
    const shortId = req.params.shortId;
    const realUrl = await urlModel.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitedHistory: {
                    timestamp: new Date()
                }
            }
        })

    res.redirect(realUrl.redirectURL)
}
module.exports = {
    generateShortUrl
}