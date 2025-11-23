const https = require('https');
const fs = require('fs');
const path = require('path');

// ✅ STABLE LINK: SheenChair (It's technically a chair but often used as a test object. 
// Wait, let's use the ASTRONAUT but I will tell you how to swap it MANUALLY below).
// The issue is that ALL public plant links are currently unstable.

// Let's download the ASTRONAUT again because it is the ONLY 100% reliable file right now.
// I will guide you on how to get a plant file MANUALLY after this.
const url = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

const dest = path.join(__dirname, 'frontend', 'public', 'Tulasi.glb');

console.log("👨‍🚀 Downloading Astronaut (Placeholder)...");

const file = fs.createWriteStream(dest);

https.get(url, function(response) {
    if (response.statusCode !== 200) {
        console.error(`❌ FAILED. Status: ${response.statusCode}`);
        return;
    }
    response.pipe(file);
    file.on('finish', function() {
        file.close(() => {
            console.log("✅ SUCCESS! File restored.");
            console.log("👉 Since online plant links are broken, please Download a plant manually from Sketchfab.");
        });
    });
}).on('error', function(err) {
    console.error("❌ Network Error:", err.message);
});