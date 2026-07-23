// Logout functionality
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        document.cookie = 'jwt=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
        document.location.href = "/";
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Lógica de Actualización
    const updateBtn = document.getElementById('update-btn');
    if (updateBtn) {
        updateBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const usuario = document.getElementById('nuevoUsuario').value;
            const password = document.getElementById('nuevaPassword').value;

            const res = await fetch('/update', { 
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuario, password })
            });

            const data = await res.json();
            if (data.status === "ok") {
                alert("Perfil actualizado correctamente");
            } else {
                alert("Error al actualizar");
            }
        });
    }
});

// Función para borrar cuenta
window.eliminarCuenta = async () => {
    if (confirm("¿Estás seguro? Esta acción no se puede deshacer.")) {
        const res = await fetch('/delete', { method: 'DELETE' }); 
        const data = await res.json();
        if (data.status === "ok") {
            window.location.href = "/";
        } else {
            alert("Error al eliminar");
        }
    }
};