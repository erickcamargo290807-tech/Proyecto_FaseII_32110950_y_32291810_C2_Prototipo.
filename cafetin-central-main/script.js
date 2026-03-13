const credenciales = [
  { usuario: "ClienteUCV", contraseña: "Central_123", redireccion: "./catalogo/index.html" },
  { usuario: "caja_01",    contraseña: "Cajero#123",  redireccion: "./caja/index.html"      },
  { usuario: "adminRoot",  contraseña: "cafetinAdmin",redireccion: "./administracion/index.html" }
];

// ── Elementos del DOM ─────────────────────────────────────────
const botonLogin  = document.getElementById("boton-login");
const avisoError  = document.querySelector(".aviso-error-formulario");
const botonError  = document.querySelector(".boton-error");

// ── Funciones ─────────────────────────────────────────────────
function mostrarError() {
  avisoError.style.display = "flex";
}

function ocultarError() {
  avisoError.style.display = "none";
}

function iniciarSesion() {
  const usuario   = document.getElementById("usuario").value.trim();
  const contraseña = document.getElementById("contraseña").value;

  const encontrado = credenciales.find(
    c => c.usuario === usuario && c.contraseña === contraseña
  );

  if (encontrado) {
    window.location.href = encontrado.redireccion;
  } else {
    mostrarError();
  }
}

// ── Eventos ───────────────────────────────────────────────────
botonLogin.addEventListener("click", iniciarSesion);

botonError.addEventListener("click", ocultarError);

// Permitir iniciar sesion con Enter
document.getElementById("contraseña").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    iniciarSesion();
  }
});
