const https = require('https');
const fs = require('fs');

const url = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/IPhone_15_Pro_Max_Natural_Titanium.svg/512px-IPhone_15_Pro_Max_Natural_Titanium.svg.png';

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
    console.log(res.statusCode);
    const file = fs.createWriteStream('./test.png');
    res.pipe(file);
    file.on('finish', () => console.log('Downloaded'));
});
