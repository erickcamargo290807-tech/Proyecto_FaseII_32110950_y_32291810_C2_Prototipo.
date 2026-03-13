// ── Estado ────────────────────────────────────────────────────
const carrito  = [];
const historial = [];
let filtro_activo = "Todos";

// ── Elementos del DOM ─────────────────────────────────────────
const grilla_productos  = document.getElementById("grilla-productos");
const lista_carrito     = document.getElementById("lista-carrito");
const resumen_carrito   = document.getElementById("resumen-carrito");
const lista_historial   = document.getElementById("lista-historial");
const contador_carrito  = document.getElementById("contador-carrito");
const modal_overlay     = document.getElementById("modal-overlay");
const modal_boton       = document.getElementById("modal-boton");
const filtros_el        = document.getElementById("filtros");

// ── Navegación ────────────────────────────────────────────────
const nav_botones   = document.querySelectorAll(".nav-btn");
const secciones = document.querySelectorAll(".seccion");

nav_botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const objetivo = boton.dataset.seccion;

    secciones.forEach(s => s.classList.remove("activo"));
    nav_botones.forEach(b => b.classList.remove("activo"));

    document.getElementById(objetivo).classList.add("activo");
    boton.classList.add("activo");

    if (objetivo === "seccion-carrito") { 
      renderizar_carrito();
    }
    if (objetivo === "seccion-historial") { 
      renderizar_historial();
    }
  });
});

// ── Filtros de categoría ──────────────────────────────────────
function renderizar_filtros() {
  const cats = ["Todos", ...new Set(categorias)];
  filtros_el.innerHTML = cats.map(c => `
    <button class="filtro-btn ${c === filtro_activo ? 'activo' : ''}"
      onclick="aplicar_filtro('${c}')">${c}</button>
  `).join("");
}

function aplicar_filtro(cat) {
  filtro_activo = cat;
  renderizar_filtros();
  renderizar_catalogo();
}

// ── Catálogo ──────────────────────────────────────────────────
function renderizar_catalogo() {
  const productos = filtro_activo === "Todos"
    ? obtenerProductos()
    : obtenerProductosPorCategoria(filtro_activo);

  if (productos.length === 0) {
    grilla_productos.innerHTML = `<p class="vacio-msg">No hay productos en esta categoría.</p>`;
    return;
  }

  grilla_productos.innerHTML = productos.map(p => `
    <div class="carta-producto">
      <div class="carta-imagen">
        <img src="../productos-imagenes/${p.imagen}" alt="${p.nombre}"
          onerror="this.style.display='none'" />
        <span class="carta-categoria">${p.categoria}</span>
      </div>
      <div class="carta-cuerpo">
        <h3 class="carta-nombre">${p.nombre}</h3>
        <div class="carta-pie">
          <span class="carta-precio">$${p.precio.toFixed(2)}</span>
          <button class="boton-agregar" onclick="agregar_al_carrito(${p.id})">+ Añadir</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ── Carrito ───────────────────────────────────────────────────
function agregar_al_carrito(id) {
  const producto   = obtenerProductoPorId(id);
  const existente  = carrito.find(c => c.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizar_contador();
}

function actualizar_contador() {
  const total = carrito.reduce((s, c) => s + c.cantidad, 0);
  contador_carrito.textContent = total;
}

function eliminar_del_carrito(id) {
  const indice = carrito.findIndex(c => c.id === id);
  if (indice !== -1) {
    carrito.splice(indice, 1);
  }
  actualizar_contador();
  renderizar_carrito();
}

function renderizar_carrito() {
  if (carrito.length === 0) {
    lista_carrito.innerHTML  = `<p class="vacio-msg">No hay productos en el carrito.</p>`;
    resumen_carrito.innerHTML = "";
    return;
  }

  lista_carrito.innerHTML = carrito.map(item => `
    <div class="fila-carrito">
      <span class="fila-nombre">${item.nombre}</span>
      <span class="fila-cantidad">x${item.cantidad}</span>
      <span class="fila-subtotal">$${(item.precio * item.cantidad).toFixed(2)}</span>
      <button class="boton-eliminar" onclick="eliminar_del_carrito(${item.id})">✕</button>
    </div>
  `).join("");

  const subtotal = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  resumen_carrito.innerHTML = `
    <div class="resumen-fila">
      <span>Subtotal</span>
      <strong>$${subtotal.toFixed(2)}</strong>
    </div>
    <button class="boton-confirmar" onclick="confirmar_compra()">Confirmar compra</button>
  `;
}

// ── Confirmar compra ──────────────────────────────────────────
function confirmar_compra() {
  if (carrito.length === 0) return;

  const orden = {
    id:    "ORD-" + Date.now(),
    fecha: new Date().toLocaleDateString("es-VE"),
    items: carrito.map(i => ({ ...i })),
    total: carrito.reduce((s, i) => s + i.precio * i.cantidad, 0)
  };

  historial.unshift(orden);
  carrito.splice(0, carrito.length);
  actualizar_contador();
  renderizar_carrito();

  modal_overlay.style.display = "flex";
}

modal_boton.addEventListener("click", () => {
  modal_overlay.style.display = "none";
});

// ── Historial ─────────────────────────────────────────────────
function renderizar_historial() {
  if (historial.length === 0) {
    lista_historial.innerHTML = `<p class="vacio-msg">No tienes compras anteriores.</p>`;
    return;
  }

  lista_historial.innerHTML = historial.map(orden => `
    <div class="carta-orden">
      <div class="orden-cabecera">
        <span class="orden-id">${orden.id}</span>
        <span class="orden-fecha">${orden.fecha}</span>
        <span class="orden-total">$${orden.total.toFixed(2)}</span>
      </div>
      <div class="orden-items">
        ${orden.items.map(i => `
          <div class="orden-fila">
            <span>${i.nombre} x${i.cantidad}</span>
            <span>$${(i.precio * i.cantidad).toFixed(2)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

// ── Bootstrap ─────────────────────────────────────────────────
renderizar_filtros();
renderizar_catalogo();
