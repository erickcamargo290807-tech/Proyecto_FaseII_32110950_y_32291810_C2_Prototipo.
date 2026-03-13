// ══════════════════════════════════════════════
//  DATOS GLOBALES DE PRODUCTOS
//  Cada lista se relaciona por índice.
// ══════════════════════════════════════════════

// Nombres de los productos
const nombres = [
  "Arepa",
  "Tequeños",
  "Galleta de Chocolate",
  "Jugo de Mango",
  "Empanada de Carne Mechada",
  "Pisca Andina",
  "Pabellón Criollo",
  "Papelón con Limón",
  "Glup Kolita",
  "Caldo de Res",
  "Pasta con Carne Molida",
  "Chocolate Milka de Oreo"
];

// Precios de los productos
const precios = [
  4.00,  // Arepa
  2.47,  // Tequeños
  1.50,  // Galleta de Chocolate
  2.00,  // Jugo de Mango
  3.50,  // Empanada de Carne Mechada
  4.50,  // Pisca Andina
  6.00,  // Pabellón Criollo
  2.00,  // Papelón con Limón
  1.50,  // Glup Kolita
  5.00,  // Caldo de Res
  5.50,  // Pasta con Carne Molida
  3.00   // Chocolate Milka de Oreo
];

// Categorias de los productos
const categorias = [
  "Desayuno",  // Arepa
  "Desayuno",  // Tequeños
  "Dulce",     // Galleta de Chocolate
  "Bebida",    // Jugo de Mango
  "Desayuno",  // Empanada de Carne Mechada
  "Almuerzo",  // Pisca Andina
  "Almuerzo",  // Pabellón Criollo
  "Bebida",    // Papelón con Limón
  "Bebida",    // Glup Kolita
  "Almuerzo",  // Caldo de Res
  "Almuerzo",  // Pasta con Carne Molida
  "Postre"     // Chocolate Milka de Oreo
];

// Imagenes de los productos
const imagenes = [
  "arepa.webp",
  "tequenos.webp",
  "galleta-chocolate.webp",
  "jugo-mango.webp",
  "empanada-carne-mechada.webp",
  "pisca-andina.webp",
  "pabellon-criollo.webp",
  "papelon-limon.webp",
  "glup-kolita.webp",
  "caldo-res.webp",
  "pasta-carne-molida.webp",
  "chocolate-milka-oreo.webp"
];

// Lista de ids de productos activos
const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// ══════════════════════════════════════════════
//  FUNCIONES PARA EL MANEJO DE PRODUCTOS
// ══════════════════════════════════════════════

// Obtener todos los productos activos como lista de objetos
function obtenerProductos() {
  return ids.map(i => ({
    id:        i,
    nombre:    nombres[i],
    precio:    precios[i],
    categoria: categorias[i],
    imagen:    imagenes[i]
  }));
}

// Obtener un solo producto por su id
function obtenerProductoPorId(id) {
  if (!ids.includes(id)) {
    return null;
  }

  return {
    id:        id,
    nombre:    nombres[id],
    precio:    precios[id],
    categoria: categorias[id],
    imagen:    imagenes[id]
  };
}

// Obtener productos filtrados por categoría
function obtenerProductosPorCategoria(categoria) {
  return obtenerProductos().filter(p => p.categoria === categoria);
}

// Insertar un nuevo producto
function insertarProducto(nombre, precio, categoria, imagen) {
  const nuevoId = nombres.length;
  nombres.push(nombre);
  precios.push(precio);
  categorias.push(categoria);
  imagenes.push(imagen);
  ids.push(nuevoId);
}

// Eliminar un producto por su id
function eliminarProducto(id) {
  const indice = ids.indexOf(id);
  if (indice === -1) {
    return;
  }

  const indiceLista = id;
  nombres.splice(indiceLista, 1);
  precios.splice(indiceLista, 1);
  categorias.splice(indiceLista, 1);
  imagenes.splice(indiceLista, 1);
  ids.splice(indice, 1);

  for (let i = 0; i < ids.length; i++) {
    if (ids[i] > indiceLista) {
      ids[i]--;
    }
  }
}

// Verificar si un producto existe y está activo
function productoExiste(id) {
  return ids.includes(id);
}
