import { app } from "./firebase.js";

console.log("✅ Conectado a Firebase:", app.name);


import { auth, db } from "./firebase.js";
    import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
    import { doc, setDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

    const form = document.getElementById("registroForm");
    const mensaje = document.getElementById("mensaje");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const contrasena = document.getElementById("contrasena").value;
        const telefono = document.getElementById("telefono").value;

        // Opcional: Deshabilitar botón para evitar doble clic
        const botonRegistro = form.querySelector('button[type="submit"]');
        botonRegistro.disabled = true;
        mensaje.textContent = "Procesando...";

        try {
            // PASO 1: Crear usuario en Authentication (seguro por Firebase)
            const cred = await createUserWithEmailAndPassword(auth, correo, contrasena);
            const user = cred.user; // Obtenemos el objeto usuario

            // ⭐ PASO 2: Guardar datos adicionales en Firestore ⭐
            await setDoc(doc(db, "usuarios", user.uid), {
                nombre: nombre,
                correo: correo, // Ya está en Auth, pero se guarda para referencia
                telefono: telefono,
                rol: "cliente", // Puedes usar esto para gestionar permisos después
                creado: new Date()
            });

            mensaje.style.color = "green";
            mensaje.textContent = "✅ Registro exitoso, redirigiendo...";
            
            // Redirige después de un breve retraso
            setTimeout(() => {
                window.location.href = "CLIENTE.html";
            }, 2000);
            
        } catch (error) {
            console.error(error);
            
            // Manejo de errores amigable (puedes expandir esto)
            let mensajeError = "Error desconocido.";
            if (error.code === 'auth/email-already-in-use') {
                mensajeError = "Este correo ya está registrado.";
            } else if (error.code === 'auth/weak-password') {
                mensajeError = "La contraseña debe tener al menos 6 caracteres.";
            }
            
            mensaje.style.color = "red";
            mensaje.textContent = "⚠️ Error: " + mensajeError;
            
        } finally {
             // Siempre vuelve a habilitar el botón si no hubo redirección
             botonRegistro.disabled = false;
        }
    });