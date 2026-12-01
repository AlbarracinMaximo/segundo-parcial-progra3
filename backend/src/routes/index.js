// Archivo de barril: centraliza todas las rutas del proyecto y las re-exporta desde un solo modulo
import adminRoutes from "./admin.routes.js";
import productRoutes from "./product.routes.js";
import ventasRoutes from "./ventas.routes.js";
import viewRoutes from "./view.routes.js";

export {
    adminRoutes,
    productRoutes,
    ventasRoutes,
    viewRoutes
};