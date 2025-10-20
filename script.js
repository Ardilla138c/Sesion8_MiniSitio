// 🌙 CAMBIO DE TEMA
const botonTema = document.getElementById("botonTema");
botonTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// 🧾 VALIDACIÓN DEL FORMULARIO
const form = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const password = document.getElementById("password");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const errorPassword = document.getElementById("errorPassword");
const resultado = document.getElementById("resultado");

// Validación en tiempo real
nombre.addEventListener("input", () => {
    errorNombre.textContent = nombre.value.trim() === "" ? "El nombre es obligatorio." : "";
});

correo.addEventListener("input", () => {
    errorCorreo.textContent = correo.value.includes("@") ? "" : "Debe incluir el símbolo @.";
});

edad.addEventListener("input", () => {
    const valor = parseInt(edad.value);
    errorEdad.textContent = valor > 18 ? "" : "Debes ser mayor de 18 años.";
});

password.addEventListener("input", () => {
    errorPassword.textContent = password.value.length > 6 ? "" : "La contraseña debe tener más de 6 caracteres.";
});

// Validación al enviar
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (
        nombre.value.trim() !== "" &&
        correo.value.includes("@") &&
        parseInt(edad.value) > 18 &&
        password.value.length > 6
    ) {
        resultado.textContent = "✅ Registro exitoso.";
        resultado.style.color = "green";
        form.reset();
    } else {
        resultado.textContent = "⚠️ Corrige los errores antes de enviar.";
        resultado.style.color = "red";
    }
});
