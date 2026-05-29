const https = require('https');
const fs = require('fs');

const path = './public/img';
if (!fs.existsSync(path)) fs.mkdirSync(path, { recursive: true });

const images = [
    { id: 1, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Xiaomi_Redmi_Note_11.jpg/512px-Xiaomi_Redmi_Note_11.jpg" },
    { id: 2, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Samsung_Galaxy_S24_Ultra.png/512px-Samsung_Galaxy_S24_Ultra.png" },
    { id: 3, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/IPhone_15_Pro_Max_Natural_Titanium.svg/512px-IPhone_15_Pro_Max_Natural_Titanium.svg.png" },
    { id: 4, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Xiaomi_Poco_X3_Pro.png/512px-Xiaomi_Poco_X3_Pro.png" },
    { id: 5, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Motorola_Edge_30.jpg/512px-Motorola_Edge_30.jpg" },
    { id: 6, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/IPhone_13_Pro_Max_Vector.svg/512px-IPhone_13_Pro_Max_Vector.svg.png" },
    { id: 7, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Samsung_Galaxy_S10_black.svg/512px-Samsung_Galaxy_S10_black.svg.png" },
    { id: 8, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/HP_Pavilion_dv6.png/512px-HP_Pavilion_dv6.png" },
    { id: 9, url: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Apple_Macbook_Air_M1.png" },
    { id: 10, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Macbook_Pro_13-inch.png/512px-Macbook_Pro_13-inch.png" },
    { id: 11, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Lenovo_G500s_laptop.JPG/512px-Lenovo_G500s_laptop.JPG" },
    { id: 12, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Asus_ZenBook_UX31E_front.JPG/512px-Asus_ZenBook_UX31E_front.JPG" },
    { id: 13, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Lenovo_ThinkPad_X1_Carbon.jpg/512px-Lenovo_ThinkPad_X1_Carbon.jpg" },
    { id: 14, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Dell_Inspiron_Mini_9%2C_2008%2C_black.jpg/512px-Dell_Inspiron_Mini_9%2C_2008%2C_black.jpg" },
    { id: 15, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/DualSense_-_Front.jpg/512px-DualSense_-_Front.jpg" },
    { id: 16, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Xbox_Wireless_Controller_-_Carbon_Black.jpg/512px-Xbox_Wireless_Controller_-_Carbon_Black.jpg" },
    { id: 17, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Nintendo-Switch-wJoyCons-BlRd-Standing-FL.png/512px-Nintendo-Switch-wJoyCons-BlRd-Standing-FL.png" },
    { id: 18, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Nintendo_Switch_Lite_-_Coral.jpg/512px-Nintendo_Switch_Lite_-_Coral.jpg" },
    { id: 19, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/PlayStation_5_and_DualSense_with_transparent_background.png/512px-PlayStation_5_and_DualSense_with_transparent_background.png" },
    { id: 201, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Xbox_Series_S_console.jpg/512px-Xbox_Series_S_console.jpg" },
    { id: 20, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Xbox_Series_X_console.jpg/512px-Xbox_Series_X_console.jpg" },
    { id: 21, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Sony_WH-1000XM5_silver.png/512px-Sony_WH-1000XM5_silver.png" },
    { id: 22, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Airpods_pro_2.png/512px-Airpods_pro_2.png" },
    { id: 23, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Kopfhoerer-beyerdynamic_dt_880.jpg/512px-Kopfhoerer-beyerdynamic_dt_880.jpg" },
    { id: 24, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AirPods_Max.png/512px-AirPods_Max.png" },
    { id: 25, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Amazon_Echo_Dot_-_3rd_Gen.jpg/512px-Amazon_Echo_Dot_-_3rd_Gen.jpg" },
    { id: 26, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Earbuds_Sony.png/512px-Earbuds_Sony.png" },
    { id: 27, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/HP_Pavilion_monitor_%2822cw%29.png/512px-HP_Pavilion_monitor_%2822cw%29.png" },
    { id: 28, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Samsung_LED_Monitor.jpg/512px-Samsung_LED_Monitor.jpg" },
    { id: 29, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Apple_Cinema_Display_20.svg/512px-Apple_Cinema_Display_20.svg.png" },
    { id: 30, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/CRT_monitor.jpg/512px-CRT_monitor.jpg" },
    { id: 31, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_Magic_Keyboard.jpg/512px-Apple_Magic_Keyboard.jpg" },
    { id: 32, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Computer_mouse_%28computer_generated%29.jpg/512px-Computer_mouse_%28computer_generated%29.jpg" },
    { id: 33, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Computer_keyboard_-_standard.jpg/512px-Computer_keyboard_-_standard.jpg" },
    { id: 34, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Logitech_Webcam_C920.jpg/512px-Logitech_Webcam_C920.jpg" },
    { id: 35, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Logitech_MX_Master.jpg/512px-Logitech_MX_Master.jpg" },
    { id: 36, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/USB_Type-C_to_Type-A_adapter.png/512px-USB_Type-C_to_Type-A_adapter.png" }
];

let completed = 0;

images.forEach(img => {
    https.get(img.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
        if (res.statusCode === 200 || res.statusCode === 304 || res.statusCode === 302 || res.statusCode === 301) {
            const w = fs.createWriteStream(`${path}/${img.id}.png`);
            res.pipe(w);
            w.on('finish', () => { w.close(); completed++; console.log('Downloaded', img.id); });
        } else {
            console.error('Failed to download', img.id, res.statusCode);
        }
    }).on('error', e => console.error(e));
});
