const mensajeError = document.getElementsByClassName("error")[0];

document.getElementById("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // 1. Captura de datos (Correctamente lo tenías ya)
    const user = e.target.user.value;
    const password = e.target.password.value;
    const role = e.target.role.value; 

    try {
        // 2. Envío al servidor
        const res = await fetch("http://localhost:4000/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user, password, role })
        });

        // 3. Manejo de respuesta del servidor
        if (!res.ok) {
            // Si el servidor responde con error (ej. usuario ya existe), mostramos el mensaje
            mensajeError.style.display = "block";
            return;
        }

        const resJson = await res.json();
        
        // 4. Redirección si el registro fue exitoso
        if (resJson.redirect) {
            window.location.href = resJson.redirect;
        }
    } catch (error) {
        // 5. Manejo de errores de conexión
        console.error("Error al conectar con el servidor:", error);
        mensajeError.style.display = "block";
    }
});