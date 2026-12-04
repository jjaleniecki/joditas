const fs = require('fs');
const path = require('path');

const pathJson = path.join(__dirname, '../assets/json/eventos.json');
//const archivoEventos = fs.readFileSync(pathJson, 'utf-8');

function obtenerEventosJson() {
    const archivoEventos = fs.readFileSync(pathJson, 'utf-8');
    return JSON.parse(archivoEventos);
}

function obtenerEventoJson(id) {
    const eventosJson = JSON.parse(fs.readFileSync(pathJson, 'utf-8'));
    return eventosJson.find(evento => evento.id == id);
}

function crearEvento(nuevoEvento) {
    const eventosJson = JSON.parse(fs.readFileSync(pathJson, 'utf-8'));
    eventosJson.push(nuevoEvento);
    fs.writeFileSync(pathJson, JSON.stringify(eventosJson, null, 4), 'utf-8');
    return nuevoEvento;
}

function eliminarEvento(id) {
    const eventos = JSON.parse(fs.readFileSync(pathJson, 'utf-8'));
    const indice = eventos.findIndex(e => e.id == id);
    if (indice === -1) return null;

    const [eliminado] = eventos.splice(indice, 1);
    fs.writeFileSync(pathJson, JSON.stringify(eventos, null, 4), 'utf-8');
    return eliminado;
}

function actualizarEvento(id, eventoActualizado) {
    const eventos = JSON.parse(fs.readFileSync(pathJson, 'utf-8'));
    const indice = eventos.findIndex(e => e.id == id);
    if (indice === -1) return null;

    eventos[indice] = eventoActualizado ;
    fs.writeFileSync(pathJson, JSON.stringify(eventos, null, 4), 'utf-8');
    return eventoActualizado;
};

module.exports = { obtenerEventoJson, obtenerEventosJson, crearEvento, eliminarEvento, actualizarEvento };