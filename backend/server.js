const express = require("express");
const path = require('path');
const routersEventos = require('./routers/routers_eventos.js');
const app = express();

const port = 4001;

app.use('/images', express.static(path.join(__dirname, '../backend/assets/images'))); //rn

app.use("/", routersEventos);

app.listen(port, () => {
  console.log("UP");
});

