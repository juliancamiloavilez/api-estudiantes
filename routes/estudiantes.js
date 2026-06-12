const express = require("express");
const router = express.Router();

let estudiantes = [];

// GET
router.get("/", (req, res) => {
    res.json(estudiantes);
});

// POST
router.post("/", (req, res) => {

    estudiantes.push(req.body);

    res.json({
        mensaje: "Estudiante creado",
        estudiante: req.body
    });

});

// PUT
router.put("/:id", (req, res) => {

    res.json({
        mensaje: `Estudiante ${req.params.id} actualizado`
    });

});

// DELETE
router.delete("/:id", (req, res) => {

    res.json({
        mensaje: `Estudiante ${req.params.id} eliminado`
    });

});

module.exports = router;