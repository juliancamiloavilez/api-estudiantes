module.exports = (req, res, next) => {

    const { edad } = req.body;

    if (edad < 18) {
        return res.status(400).json({
            mensaje: "La edad mínima es 18 años"
        });
    }

    next();
};