// Controladores de autenticacion y alta de administradores
import bcrypt from "bcrypt";
import AdminModel from "../models/admin.models.js";

// POST /api/admin/login -> Autentica a un administrador
const loginAdmin = async (req, res) => {
    try {
        const { usuario, password } = req.body;

        // Buscamos el usuario en la base de datos a traves del modelo
        const rows = await AdminModel.selectAdminByUsuario(usuario);

        if (rows.length === 0) {
            return res.status(401).json({
                error: "Usuario no encontrado"
            });
        }

        const admin = rows[0];

        // Comparamos la contraseña ingresada con el hash guardado en la BBDD usando bcrypt
        const match = await bcrypt.compare(password, admin.password);

        if (!match) {
            return res.status(401).json({
                error: "Contraseña incorrecta"
            });
        }

        // Devolvemos id y usuario (nunca la contraseña)
        res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            usuario: {
                id: admin.id_usuario,
                usuario: admin.usuario
            }
        });

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ error: error.message });
    }
};

// POST /api/admin/registrar -> Crea un nuevo administrador con contraseña encriptada
const createAdmin = async (req, res) => {
    try {
        const { usuario, password } = req.body;

        if (password.length < 4) {
            return res.status(400).json({
                error: "La contraseña debe tener al menos 4 caracteres"
            });
        }

        // Verificamos que el nombre de usuario no este ocupado
        const existentes = await AdminModel.selectAdminByUsuario(usuario);
        if (existentes.length > 0) {
            return res.status(400).json({
                error: "Ese nombre de usuario ya está registrado"
            });
        }

        // Hasheamos la contraseña con bcrypt (10 rondas de sal)
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Guardamos el nuevo administrador con el hash en MySQL
        const result = await AdminModel.insertNewAdmin(usuario, hashedPassword);

        res.status(201).json({
            mensaje: "Administrador registrado exitosamente",
            id_usuario: result.insertId
        });

    } catch (error) {
        console.error("Error al crear administrador:", error);
        res.status(500).json({ error: error.message });
    }
};

export {
    loginAdmin,
    createAdmin
};