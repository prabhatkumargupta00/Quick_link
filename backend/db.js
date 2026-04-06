
const mongoose = require('mongoose')

async function connectDB(url) {
    const uri = url || process.env.MONGO_URI
    if (!uri) {
        const err = new Error('MONGO_URI not provided')
        console.error(err.message)
        throw err
    }

    try {
        const connection = await mongoose.connect(uri)
        return connection
    } catch (err) {
        console.error('Error connecting to MongoDB:', err.message || err)
        throw err
    }
}

module.exports = connectDB