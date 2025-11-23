🌿 Virtual Herbal Garden - SIH 2024

Problem Statement

ID: SIH1555 (Ministry of AYUSH)

Title: Create a Virtual Herbal Garden that provides an interactive, educational, and immersive experience to users, showcasing the diverse range of medicinal plants used in AYUSH.

🚀 Our Solution

We have built a Full-Stack Web Application that brings the herbal garden to your home.
Unlike static websites, our solution features:

Interactive 3D Models: Users can rotate and zoom into plants (Tulsi, Bamboo, Aloe Vera) to identify them.

Offline Capability: A unique "Local Loading Engine" ensures the app works even without internet.

🤖 Dr. Herbal AI: An integrated AI Chatbot that answers queries about medicinal uses instantly.

📱 AR Integration: QR codes allow users to project the plants into their real-world environment using their phones.

Virtual Tour: An interactive map view for a gamified exploration experience.

🛠️ Tech Stack

Frontend: React.js, CSS3 (Custom Green Theme)

Backend: Node.js, Express.js

Database: MongoDB Atlas (Cloud)

3D Engine: Google Model Viewer (WebXR)

AI: Custom Logic / Gemini API Integration

Tools: Axios, Mongoose, FileSystem (fs)

📂 Project Structure

virtual-herbal-garden/
│
├── backend/             # Server & Database Logic
│   ├── models/          # Database Schemas (Plant.js)
│   ├── routes/          # API Routes (plantRoutes.js)
│   └── server.js        # Main Server Entry Point
│
├── frontend/            # React UI & 3D Viewer
│   ├── public/          # Static Files & 3D Models (.glb)
│   └── src/             # React Components (App.js)
│
├── get_bamboo.js        # Automation Script for downloading assets
└── README.md            # You are here!


⚡ How to Run Locally

1. Start the Backend Server

cd backend
npx nodemon server.js


(Wait for "✅ MongoDB Connected")

2. Start the Frontend Website

cd frontend
npm start


(The app will open at http://localhost:3000)

🌟 Key Features to Demo

The Grid: Show the beautiful cards with 3D plants.

The Map: Click "Virtual Tour" to see the interactive garden map.

The Bot: Open "Dr. Herbal" and ask "What is Tulsi used for?"

The Magic: Delete a plant and re-add it using the offline file /Bamboo.glb.

👥 Team Members

[Your Name] - Full Stack Developer

[Member 2] - UI/UX

[Member 3] - Research & Data