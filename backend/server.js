const express = require("express");
const path = require('path');
const routersEventos = require('./routers/routers_eventos.js');
const cookieParser = require('cookie-parser');
const app = express();

const port = 4001;

app.use(express.json());
app.use(cookieParser());

app.use('/images', express.static(path.join(__dirname, '../backend/assets/images'))); //rn

app.use("/", routersEventos);

app.listen(port, () => {
  console.log("UP");
});

