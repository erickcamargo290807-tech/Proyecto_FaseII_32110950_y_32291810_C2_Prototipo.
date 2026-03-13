// ── Estado ────────────────────────────────────────────────────
let id_pendiente = null;

// ── Elementos del DOM ─────────────────────────────────────────
const nav_botones          = document.querySelectorAll(".nav-btn");
const secciones            = document.querySelectorAll(".seccion");
const boton_agregar        = document.getElementById("boton-agregar");
const aviso_exito          = document.getElementById("aviso-exito");
const aviso_eliminado      = document.getElementById("aviso-eliminado");
const aviso_confirmacion   = document.getElementById("aviso-confirmacion");
const confirmacion_nombre  = document.getElementById("confirmacion-nombre");
const lista_eliminar       = document.getElementById("lista-eliminar");
const lista_agregados      = document.getElementById("lista-agregados");
const productos_wrapper    = document.getElementById("productos-agregados-wrapper");

// ── Navegación ────────────────────────────────────────────────
nav_botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const objetivo = boton.dataset.seccion;

    secciones.forEach(s => s.classList.remove("activo"));
    nav_botones.forEach(b => b.classList.remove("activo"));

    document.getElementById(objetivo).classList.add("activo");
    boton.classList.add("activo");

    if (objetivo === "seccion-eliminar") renderizar_lista_eliminar();
  });
});

// ── Agregar producto ──────────────────────────────────────────
boton_agregar.addEventListener("click", () => {
  const nombre    = document.getElementById("input-nombre").value.trim();
  const precio    = parseFloat(document.getElementById("input-precio").value);
  const categoria = document.getElementById("input-categoria").value;
  const archivo   = document.getElementById("input-imagen").files[0];

  if (!nombre) {
    alert("Por favor ingresa el nombre del producto.");
    return;
  }
  if (!precio || precio <= 0 || isNaN(precio)) {
    alert("Por favor ingresa un precio válido mayor a 0.");
    return;
  }
  if (!archivo) {
    alert("Por favor selecciona una imagen .webp.");
    return;
  }
  if (!archivo.name.endsWith(".webp")) {
    alert("Solo se aceptan archivos con extensión .webp.");
    return;
  }

  const nombre_imagen = archivo.name;
  insertarProducto(nombre, precio, categoria, nombre_imagen);
  mostrar_producto_agregado(nombre, precio, categoria, nombre_imagen);
  mostrar_aviso_exito();
  limpiar_formulario();
});

function mostrar_producto_agregado(nombre, precio, categoria, imagen) {
  productos_wrapper.style.display = "block";
  const item = document.createElement("div");
  item.className = "agregado-item";
  item.innerHTML = `
    <span class="agregado-nombre">${nombre}</span>
    <span class="agregado-categoria">${categoria}</span>
    <span class="agregado-precio">$${precio.toFixed(2)}</span>
    <span class="agregado-imagen">${imagen}</span>
  `;
  lista_agregados.appendChild(item);
}

function mostrar_aviso_exito() {
  aviso_exito.style.display = "block";
  setTimeout(() => aviso_exito.style.display = "none", 2500);
}

function limpiar_formulario() {
  document.getElementById("input-nombre").value  = "";
  document.getElementById("input-precio").value  = "";
  document.getElementById("input-categoria").selectedIndex = 0;
  document.getElementById("input-imagen").value  = "";
}

// ── Eliminar producto ─────────────────────────────────────────
function renderizar_lista_eliminar() {
  const productos = obtenerProductos();

  if (productos.length === 0) {
    lista_eliminar.innerHTML = `<p class="vacio-msg">No hay productos en el menú.</p>`;
    return;
  }

  lista_eliminar.innerHTML = productos.map(p => `
    <div class="eliminar-fila" id="eliminar-fila-${p.id}">
      <div class="eliminar-info">
        <span class="eliminar-nombre">${p.nombre}</span>
        <span class="eliminar-categoria">${p.categoria}</span>
      </div>
      <span class="eliminar-precio">$${p.precio.toFixed(2)}</span>
      <button class="boton-danger" onclick="solicitar_eliminacion(${p.id}, '${p.nombre}')">
        Eliminar
      </button>
    </div>
  `).join("");

  cancelar_eliminacion();
}

function solicitar_eliminacion(id, nombre) {
  id_pendiente = id;
  confirmacion_nombre.textContent = nombre;
  aviso_confirmacion.style.display = "block";
}

function confirmar_eliminacion() {
  if (id_pendiente === null) return;
  eliminarProducto(id_pendiente);
  id_pendiente = null;
  aviso_confirmacion.style.display = "none";
  aviso_eliminado.style.display = "block";
  setTimeout(() => aviso_eliminado.style.display = "none", 2500);
  renderizar_lista_eliminar();
}

function cancelar_eliminacion() {
  id_pendiente = null;
  aviso_confirmacion.style.display = "none";
}

// ── Bootstrap ─────────────────────────────────────────────────
renderizar_lista_eliminar();
