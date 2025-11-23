const https = require('https');
const fs = require('fs');
const path = require('path');

// ✅ We download the AVOCADO because it's green and reliable
const url = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Avocado/glTF-Binary/Avocado.glb";

// 🎯 We save it as 'Aloe.glb' so your website is ready for the real file later
const dest = path.join(__dirname, 'frontend', 'public', 'Aloe.glb');

console.log("🌵 Preparing Aloe Vera Model...");

const file = fs.createWriteStream(dest);

https.get(url, function(response) {
    if (response.statusCode !== 200) {
        console.error(`❌ FAILED. Status: ${response.statusCode}`);
        return;
    }
    response.pipe(file);
    file.on('finish', function() {
        file.close(() => {
            console.log("✅ SUCCESS! Aloe.glb is ready in your folder.");
            console.log("👉 Go to your website and use this link: /Aloe.glb");
        });
    });
}).on('error', function(err) {
    console.error("❌ Error:", err.message);
});