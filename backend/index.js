
const express = require("express");
const cors = require("cors");
const app = express();
const urlRoutes = require('./routes/url.routes')
const connectDB = require("./db")
const generationRoutes = require('./routes/generation.routes')
const dotenv = require('dotenv')
dotenv.config()

// cors configuration
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173', 
}));
app.use(express.json())

// Routes for url shortening and analytics
app.use('/url', urlRoutes)

// to redirect the user to original url
app.use('/', generationRoutes)


connectDB(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected')
    })
    .catch((err) => {
        console.error('MongoDB Connection Error:', err)
        process.exit(1)
    })




app.use((req, res) => {
    res.status(404).json({
        error: "Page Not Found",
        message: "The requested resource could not be found."
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`)
})
