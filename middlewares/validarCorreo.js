module.exports = (req, res, next) => {

    const { correo } = req.body;

    if (!correo) {
        return res.status(400).json({
            mensaje: "Correo obligatorio"
        });
    }

    next();
};