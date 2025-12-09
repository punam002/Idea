const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ideas', require('./routes/ideaRoutes'));

const port = 3000;

async function connectToMongo() {
    try {
        const uri = "mongodb+srv://punam24_db_user:ByP2rr519SXm79bz@cluster0.j8pahb9.mongodb.net/ideaapp?retryWrites=true&w=majority";
        
        await mongoose.connect(uri);
        
        console.log('✅ Connected to MongoDB');
    } catch (err) {
        console.error('❌ Failed to connect to MongoDB:', err.message);
        process.exit(1);
    }
}

app.get("/", (req, res) => {
    res.json({ 
        message: "✅ IdeaHub Backend Server Running!",
        status: "Connected"
    });
});

app.get("/home", (req, res) => {
    res.send("welcome to home page!");
});

(async () => {
    await connectToMongo();

    const server = app.listen(port, () => {
        console.log(`🚀 Server is running on port ${port}`);
        console.log(`🌐 Frontend: http://localhost:5173`);
        console.log(`📡 Backend: http://localhost:${port}`);
    });

    process.on('SIGINT', async () => {
        console.log('Shutting down...');
        server.close();
        if (mongoose.connection) await mongoose.connection.close();
        process.exit(0);
    });
})();

