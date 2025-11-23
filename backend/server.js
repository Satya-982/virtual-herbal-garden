const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Connection Error:", err));

// Basic Route
app.get('/', (req, res) => {
    res.send('Virtual Herbal Garden API is Running!');
});

// ✅ FIXED IMPORT: Now it looks for 'plantRoutes.js' correctly
const plantRoutes = require('./routes/plantRoutes');
app.use('/api/plants', plantRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});