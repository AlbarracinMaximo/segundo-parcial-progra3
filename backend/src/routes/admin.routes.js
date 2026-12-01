// Este archivo define las rutas de administracion (en este caso, la autenticacion/login del administrador)

/*===========================
    Rutas de autenticacion
===========================*/
// Router es una herramienta de Express que funciona como una "mini aplicacion de express" para modularizar rutas y no cargar todo en index.js
import { Router } from "express";

import { loginAdmin, createAdmin } from "../controllers/admin.controllers.js";

import { validateAdmin } from "../middlewares/admin.middleware.js";

// Inicializamos Router (hacemos lo mismo que con const app = express(), pero solo para este grupo de rutas)
const router = Router();


/////////////////////////////////
// POST login administrador
// POST /api/admin/login -> Valida credenciales e inicia sesion
router.post("/login", validateAdmin, loginAdmin);

// POST /api/admin/registrar -> Registra un nuevo administrador con bcrypt
router.post("/registrar", validateAdmin, createAdmin);

export default router;