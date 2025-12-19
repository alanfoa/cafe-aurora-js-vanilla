document.addEventListener("DOMContentLoaded", () => {
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const mensaje = document.getElementById("mensaje");
    const form = document.getElementById("formContacto");

 
    email.addEventListener("input", () => {
        if (!email.value.includes("@") || !email.value.includes(".")) {
            email.style.border = "2px solid red";
        } else {
            email.style.border = "2px solid green";
        }
    });


    form.addEventListener("submit", (e) => {
        if (nombre.value === "" || email.value === "" || mensaje.value === "") {
            alert("Todos los campos deben estar completos.");
            e.preventDefault();
            return;
        }

        if (!email.value.includes("@") || !email.value.includes(".")) {
            alert("Ingresa un email válido.");
            e.preventDefault();
            return;
        }
        alert("¡Mensaje enviado!");
    });
});