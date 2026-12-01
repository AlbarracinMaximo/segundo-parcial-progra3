// Gestiona el formulario para registrar nuevos administradores enviando POST /api/admin/registrar

// Verificamos que el administrador haya iniciado sesion antes de ingresar
if (!sessionStorage.getItem("adminUsuario")) {
    window.location.href = "/login";
}

const crearAdminForm = document.getElementById("crearAdminForm");
const inputNuevoUsuario = document.getElementById("nuevoUsuario");
const inputNuevaPassword = document.getElementById("nuevaPassword");
const adminError = document.getElementById("adminError");
const adminExito = document.getElementById("adminExito");

const API_URL_REGISTER = "http://localhost:3000/api/admin/registrar";

crearAdminForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const usuario = inputNuevoUsuario.value.trim();
    const password = inputNuevaPassword.value.trim();

    adminError.style.display = "none";
    adminExito.style.display = "none";

    try {
        const response = await fetch(API_URL_REGISTER, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ usuario, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Error al registrar el administrador");
        }

        adminExito.textContent = data.mensaje;
        adminExito.style.display = "block";
        crearAdminForm.reset();

    } catch (error) {
        adminError.textContent = error.message;
        adminError.style.display = "block";
    }
});