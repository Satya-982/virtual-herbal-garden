const https = require('https');
const fs = require('fs');
const path = require('path');

// ✅ We are downloading the ASTRONAUT because we know it works 100%
const url = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";

// 🚨 BUT we are saving it as 'Bamboo.glb' so your website code doesn't need changing
const dest = path.join(__dirname, 'frontend', 'public', 'Bamboo.glb');

console.log("👨‍🚀 Downloading Astronaut (disguised as Bamboo)...");

const file = fs.createWriteStream(dest);

https.get(url, function(response) {
    if (response.statusCode !== 200) {
        console.error(`❌ FAILED. Status Code: ${response.statusCode}`);
        file.close();
        fs.unlink(dest, () => {}); 
        return;
    }

    response.pipe(file);

    file.on('finish', function() {
        file.close(() => {
            const stats = fs.statSync(dest);
            const sizeMB = stats.size / (1024 * 1024);
            console.log(`✅ SUCCESS! File downloaded.`);
            console.log(`📦 Size: ${sizeMB.toFixed(2)} MB`);
            console.log("👉 Go to your website and use: /Bamboo.glb");
        });
    });
}).on('error', function(err) {
    fs.unlink(dest);
    console.error("❌ Network Error:", err.message);
});