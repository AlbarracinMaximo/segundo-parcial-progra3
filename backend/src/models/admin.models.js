// Maneja todas las consultas SQL sobre la tabla administradores
import connection from "../database/db.js";

const AdminModel = {
    // Busca un administrador por su nombre de usuario (usado en login y para evitar duplicados)
    async selectAdminByUsuario(usuario) {
        const [rows] = await connection.query(
            "SELECT * FROM administradores WHERE usuario = ?",
            [usuario]
        );
        return rows;
    },

    // Inserta un nuevo administrador con su contraseña ya hasheada con bcrypt
    async insertNewAdmin(usuario, hashedPassword) {
        const [result] = await connection.query(
            "INSERT INTO administradores (usuario, password) VALUES (?, ?)",
            [usuario, hashedPassword]
        );
        return result;
    }
};

export default AdminModel;