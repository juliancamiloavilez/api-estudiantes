module.exports = (req, res, next) => {

    const { nombre } = req.body;

    if (!nombre) {
        return res.status(400).json({
            mensaje: "Nombre obligatorio"
        });
    }

    next();
};