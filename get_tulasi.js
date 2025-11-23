const fs = require('fs');
const https = require('https');
const path = require('path');

// 1. We use a reliable working model as a placeholder
// (You can replace this file later with a real Tulasi model!)
const url = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

// 2. We save it as 'Tulasi.glb' so your code is ready for the real plant
const dest = path.join(__dirname, 'frontend', 'public', 'Tulasi.glb');

console.log("🌿 Preparing Tulasi Model...");

const file = fs.createWriteStream(dest);
https.get(url, function(response) {
  if (response.statusCode !== 200) {
      console.error(`❌ Failed to download. Status: ${response.statusCode}`);
      return;
  }
  response.pipe(file);
  file.on('finish', function() {
    file.close(() => {
      console.log("✅ SUCCESS! Tulasi.glb is ready in your folder.");
      console.log("👉 Go to your website and use this link: /Tulasi.glb");
    });
  });
}).on('error', function(err) {
    fs.unlink(dest);
    console.error("❌ Error:", err.message);
});