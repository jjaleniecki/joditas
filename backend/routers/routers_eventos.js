const express = require("express");
const jwt = require('jsonwebtoken');
const router = express.Router();
const {obtenerEventosJson, obtenerEventoJson, crearEvento, eliminarEvento, actualizarEvento} = require('../models/models_eventos.js');
const upload = require('../middleware/upload.js');
const { randomUUID } = require('crypto');
const cookieParser = require('cookie-parser');
const {auth} = require('../middleware/auth.js');
const { JWT_SECRET, ADMIN_USER, ADMIN_PASS } = require('../config/auth.js');

router.use(express.json());
router.use(cookieParser());

router.get("/eventos", async (req, res) => {
    let eventos = obtenerEventosJson();
    const { cant, offset, category } = req.query;

    if (category !== undefined) {
        if (typeof category !== 'string' || !category.trim()) {
            return res.status(400).json({ error: 'La categoría debe ser un texto no vacío' });
        }
        eventos = eventos.filter(evento => evento.category === category);
    }

    if (cant === undefined && offset === undefined && category === undefined) {
        return res.json(eventos);
    }

    const parseEntero = (valor, valorPredeterminado) => {
        if (valor === undefined) return valorPredeterminado;
        if (typeof valor !== 'string' || !/^\d+$/.test(valor)) return NaN;
        return Number(valor);
    };
    const cantidad = parseEntero(cant, 10);
    const desplazamiento = parseEntero(offset, 0);
    const esEnteroNoNegativo = valor => Number.isSafeInteger(valor) && valor >= 0;

    if (!esEnteroNoNegativo(cantidad) || cantidad < 1 || cantidad > 100) {
        return res.status(400).json({ error: 'cant debe ser un entero entre 1 y 100' });
    }
    if (!esEnteroNoNegativo(desplazamiento)) {
        return res.status(400).json({ error: 'offset debe ser un entero mayor o igual a 0' });
    }

    if (category !== undefined) {
        eventos.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
    }

    res.json(eventos.slice(desplazamiento, desplazamiento + cantidad));
});

router.post("/eventos", auth, upload.single('img'), async (req, res) => {
    try {
        const {
            title,
            venue,
            openTime,
            closeTime,
            contact,
            mapUrl,
            city,
            category,
            date,
        } = req.body;
        const camposRequeridos = { title, venue, openTime, closeTime, contact, mapUrl, city, category, date };
        const faltantes = Object.entries(camposRequeridos)
            .filter(([_, valor]) => !valor)
            .map(([clave]) => clave);
        if (faltantes.length > 0) {
            return res.status(400).json({ error: `Faltan campos: ${faltantes.join(', ')}` });
        }
        if (!req.file) {
            return res.status(400).json({ error: 'La imagen del flyer es obligatoria' });
        }
        const nuevoEvento = {
            id: randomUUID(),
            title,
            img: req.file.filename,
            venue,
            openTime,
            closeTime,
            contact,
            mapUrl,
            city,
            category,
            date,
        };
        const eventoGuardado = crearEvento(nuevoEvento);
        res.status(201).json(eventoGuardado);
    } catch (error) {
        console.error('Error al crear evento:', error);
        res.status(500).json({ error: 'Error interno al crear el evento' });
    }
});

router.get("/eventos/:id", (req, res) => {
    const evento = obtenerEventoJson(req.params.id);
    if (!evento) {
        return res.status(404).json({ error: "Evento no encontrado" });
    }
    res.json(evento);
});

router.post("/login", (req, res) =>{
    const{email, pass} = req.body;
    if(email != ADMIN_USER || pass != ADMIN_PASS){ // se trae desde config/auth.js
        return res.status(401).json({ error: "Credencial inválida" });
    }
    
    const payload = {
        email,
        role: "admin"
    };
    const token = jwt.sign(payload, JWT_SECRET, { //el JWT_SECRET se trae desde config/auth.js
        expiresIn: "3h"  // tiempo de validez del token
    });
    res.cookie('token', token, {httpOnly: true});
    return res.json({ token });
})

router.put("/eventos/:id", auth, upload.single('img'), (req, res) => {
    const eventoExistente = obtenerEventoJson(req.params.id);
    if (!eventoExistente) {
        return res.status(404).json({ error: "Evento no encontrado" });
    }
    const { title, venue, openTime, closeTime, contact, mapUrl, city, category, date } = req.body;
    const camposRequeridos = { title, venue, openTime, closeTime, contact, mapUrl, city, category, date };
    const faltantes = Object.entries(camposRequeridos)
        .filter(([_, valor]) => !valor)
        .map(([clave]) => clave);

    if (faltantes.length > 0) {
        return res.status(400).json({ error: `Faltan campos: ${faltantes.join(', ')}` });
    }

    const eventoActualizado = {
        ...eventoExistente,
        title, venue, openTime, closeTime, contact, mapUrl, city, category, date,
        img: req.file ? req.file.filename : eventoExistente.img
    };
    actualizarEvento(eventoExistente.id, eventoActualizado);
    res.json(eventoActualizado);
});

router.delete("/eventos/:id", auth, (req, res) => {
    const eventoExistente = obtenerEventoJson(req.params.id);
    if (!eventoExistente) {
        return res.status(404).json({ error: "Evento no encontrado" });
    }
    eliminarEvento(req.params.id);
    res.status(204).send();
});

module.exports = router;