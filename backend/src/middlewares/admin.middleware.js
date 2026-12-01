// Middleware de ruta para validar que lleguen usuario y contraseña en el body
const validateAdmin = (req, res, next) => {
    const { usuario, password } = req.body;

    // Si falta alguno de los campos obligatorios, cortamos con 400 Bad Request
    if (!usuario || !password) {
        return res.status(400).json({
            error: "Por favor complete usuario y contraseña"
        });
    }

    // Si estan presentes, pasamos al controlador
    next();
};

export {
    validateAdmin
};