const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/auth.js');

function auth(req, res, next) {
    // 1. Formato esperado: "Bearer eyJhbGciOiJIUzI1NiIs..."
    const authHeader = req.headers.authorization;
    let token = authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : null;

    // 2. Si no vino por header, probamos con la cookie
    if (!token) {
        token = req.cookies.token;
    }

    if (!token) {
        return res.status(401).json({ error: "Acceso denegado" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ error: "Token invalido o expirado" });
    }
}

module.exports = { auth };