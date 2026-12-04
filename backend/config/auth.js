const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

if(!process.env.JWT_SECRET || !process.env.ADMIN_USER || !process.env.ADMIN_PASS) {
    console.error("Error: Faltan variables de entorno en el archivo .env");
    process.exit(1);
}

module.exports = {
    JWT_SECRET: process.env.JWT_SECRET,
    ADMIN_USER: process.env.ADMIN_USER,
    ADMIN_PASS: process.env.ADMIN_PASS,
};