// ── Estado ────────────────────────────────────────────────────
const pedido = [];

// ── Elementos del DOM ─────────────────────────────────────────
const lista_productos = document.getElementById("lista-productos");
const pedido_items    = document.getElementById("pedido-items");
const pedido_footer   = document.getElementById("pedido-footer");
const modal_overlay   = document.getElementById("modal-overlay");
const modal_boton     = document.getElementById("modal-boton");
const recibo_contenido = document.getElementById("recibo-contenido");

// ── Renderizar lista de productos ─────────────────────────────
function renderizar_productos() {
  const productos = obtenerProductos();

  lista_productos.innerHTML = productos.map(p => `
    <div class="fila-producto">
      <div class="fila-producto-info">
        <span class="fila-producto-nombre">${p.nombre}</span>
        <span class="fila-producto-categoria">${p.categoria}</span>
      </div>
      <span class="fila-producto-precio">$${p.precio.toFixed(2)}</span>
      <button class="boton-agregar" onclick="agregar_al_pedido(${p.id})">+ Añadir</button>
    </div>
  `).join("");
}

// ── Agregar producto al pedido ────────────────────────────────
function agregar_al_pedido(id) {
  const producto  = obtenerProductoPorId(id);
  const existente = pedido.find(p => p.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    pedido.push({ ...producto, cantidad: 1 });
  }

  renderizar_pedido();
}

// ── Eliminar producto del pedido ──────────────────────────────
function eliminar_del_pedido(id) {
  const indice = pedido.findIndex(p => p.id === id);
  if (indice !== -1) pedido.splice(indice, 1);
  renderizar_pedido();
}

// ── Renderizar pedido ─────────────────────────────────────────
function renderizar_pedido() {
  if (pedido.length === 0) {
    pedido_items.innerHTML  = `<p class="vacio-msg">Selecciona productos de la lista.</p>`;
    pedido_footer.innerHTML = "";
    return;
  }

  pedido_items.innerHTML = pedido.map(item => `
    <div class="pedido-fila">
      <span class="pedido-fila-nombre">${item.nombre}</span>
      <span class="pedido-fila-cantidad">x${item.cantidad}</span>
      <span class="pedido-fila-subtotal">$${(item.precio * item.cantidad).toFixed(2)}</span>
      <button class="boton-eliminar" onclick="eliminar_del_pedido(${item.id})">✕</button>
    </div>
  `).join("");

  const total = pedido.reduce((s, i) => s + i.precio * i.cantidad, 0);

  pedido_footer.innerHTML = `
    <div class="pedido-total-fila">
      <span>Total</span>
      <strong>$${total.toFixed(2)}</strong>
    </div>
    <button class="boton-emitir" onclick="emitir_recibo()">Emitir Recibo</button>
  `;
}

// ── Emitir recibo ─────────────────────────────────────────────
function emitir_recibo() {
  if (pedido.length === 0) return;

  const total = pedido.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const fecha = new Date().toLocaleDateString("es-VE");
  const hora  = new Date().toLocaleTimeString("es-VE");

  recibo_contenido.innerHTML = `
    <div class="recibo-meta">
      <span>${fecha} — ${hora}</span>
    </div>
    <div class="recibo-items">
      ${pedido.map(i => `
        <div class="recibo-fila">
          <span>${i.nombre} x${i.cantidad}</span>
          <span>$${(i.precio * i.cantidad).toFixed(2)}</span>
        </div>
      `).join("")}
    </div>
    <div class="recibo-total-fila">
      <span>Total</span>
      <strong>$${total.toFixed(2)}</strong>
    </div>
  `;

  modal_overlay.style.display = "flex";
}

// ── Nueva venta ───────────────────────────────────────────────
modal_boton.addEventListener("click", () => {
  pedido.splice(0, pedido.length);
  renderizar_pedido();
  modal_overlay.style.display = "none";
});

// ── Bootstrap ─────────────────────────────────────────────────
renderizar_productos();
