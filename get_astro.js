const fs = require('fs');
const https = require('https');
const path = require('path');

// 1. The Link (Google's Astronaut)
const url = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

// 2. The Destination (Your public folder)
const dest = path.join(__dirname, 'frontend', 'public', 'Astronaut.glb');

console.log("👨‍🚀 Contacting Space Station...");

const file = fs.createWriteStream(dest);
https.get(url, function(response) {
  if (response.statusCode !== 200) {
      console.error(`❌ Failed! Server replied with status code: ${response.statusCode}`);
      return;
  }
  response.pipe(file);
  file.on('finish', function() {
    file.close(() => {
      console.log("✅ SUCCESS! Astronaut.glb has landed in your folder.");
      console.log("👉 Go to your website and use this link: /Astronaut.glb");
    });
  });
}).on('error', function(err) {
    fs.unlink(dest);
    console.error("❌ Error:", err.message);
});