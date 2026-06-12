const express = require("express");
const app = express();

app.use(express.json());

// Importar middlewares
const log = require("./middlewares/log");
const validarNombre = require("./middlewares/validarNombre");
const validarCorreo = require("./middlewares/validarCorreo");
const validarEdad = require("./middlewares/validarEdad");

// Middleware global
app.use(log);

// Ruta POST con validaciones
app.post(
    "/estudiantes",
    validarNombre,
    validarCorreo,
    validarEdad,
    (req, res) => {

        res.json({
            mensaje: "Estudiante registrado correctamente",
            estudiante: req.body
        });

    }
);

// Importar rutas
app.use(
    "/estudiantes",
    require("./routes/estudiantes")
);

app.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
});