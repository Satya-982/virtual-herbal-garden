const https = require('https');
const fs = require('fs');
const path = require('path');

// ✅ NEW LINK: The Avocado Plant (Official Khronos Model)
const url = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Avocado/glTF-Binary/Avocado.glb";

// 🎯 Overwrite 'Tulasi.glb' with this new plant
const dest = path.join(__dirname, 'frontend', 'public', 'Tulasi.glb');

// 🕵️‍♂️ Disguise as a browser to prevent 403 errors
const options = {
  headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
};

console.log("🥑 Swapping Astronaut for an Avocado Plant...");

const file = fs.createWriteStream(dest);

https.get(url, options, function(response) {
    // Check if the link worked
    if (response.statusCode !== 200) {
        console.error(`❌ FAILED. Status Code: ${response.statusCode}`);
        console.error("The internet link is blocked. We might need to do a manual download.");
        return;
    }

    response.pipe(file);

    file.on('finish', function() {
        file.close(() => {
            // Check file size (Avocado is ~8 MB)
            const stats = fs.statSync(dest);
            const sizeMB = stats.size / (1024 * 1024);
            console.log(`✅ SUCCESS! Plant downloaded.`);
            console.log(`📦 Size: ${sizeMB.toFixed(2)} MB`);
            console.log("👉 Go to your website and Hard Refresh (Ctrl+Shift+R)");
        });
    });
}).on('error', function(err) {
    console.error("❌ Network Error:", err.message);
});