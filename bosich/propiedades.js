/* Avisos publicados. Un objeto por propiedad:
   - destacada: true  → se muestra en la portada (index.html) y también en el listado completo.
   - destacada: false → se muestra solo en el listado completo (/propiedades).
   Estos campos se van a poder editar desde el panel de administración.
   - carpeta: ruta de fotos relativa a la raíz del sitio (01.jpg, 02.jpg, …) · fotos: cantidad de fotos disponibles. */
window.PROPIEDADES = [
  {
    id: 'p1', tipo: 'Departamento', operacion: 'venta', barrio: 'Flores', barrio_slug: 'flores',
    destacada: true,
    direccion: 'Av. Juan Bautista Alberdi 2400', precio: 70000, moneda: 'USD', expensas: 20000,
    ambientes: 2, dormitorios: 1, banios: 1, m2: 37, antiguedad: 70,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 2 ambientes ideal dos personas', badge: 'Oportunidad',
    descripcion: 'Departamento de 2 ambientes en Av. Juan Bautista Alberdi al 2400, ideal para dos personas. 37 m² cubiertos, 1 dormitorio y 1 baño, en edificio de 70 años con expensas de $20.000.',
    tags: ['Ideal 2 personas', '70 años', 'Expensas $20.000'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20el%20depto%20de%202%20ambientes%20en%20Flores%20%28USD%2070.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/20357264-flores-depto-2amb', fotos: 22, w: 960, h: 1280
  },
  {
    id: 'p2', tipo: 'Departamento', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Madero 100', precio: 70000, moneda: 'USD', expensas: 240000,
    ambientes: 3, dormitorios: 2, banios: 1, m2: 58, antiguedad: 48,
    apto_credito: true, cochera: false,
    titulo: 'Departamento de 3 ambientes amplio, piso 11', badge: 'Apto crédito',
    descripcion: 'Departamento de 3 ambientes al frente, piso 11, 58 m² cubiertos: 2 dormitorios, 1 baño, apto crédito hipotecario. Expensas $240.000.',
    tags: ['2 dormitorios', 'Al frente', 'Expensas $240.000'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20el%20depto%20de%203%20ambientes%20en%20Liniers%20%28USD%2070.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/20552537-liniers-depto-3amb', fotos: 18, w: 960, h: 1280
  },
  {
    id: 'p3', tipo: 'Departamento', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Boquerón 7000', precio: 78000, moneda: 'USD', expensas: 78000,
    ambientes: 3, dormitorios: 2, banios: 1, m2: 54.8, antiguedad: 58,
    apto_credito: true, cochera: false,
    titulo: 'Planta baja al frente, muy bajas expensas', badge: 'Oportunidad',
    descripcion: '3 ambientes en planta baja, frente a la calle, muy bajas expensas: 54,8 m² cubiertos, 2 dormitorios, 1 baño, orientación norte, a una cuadra de Plaza Sarmiento. Apto crédito, títulos perfectos, ideal renta.',
    tags: ['Planta baja', 'Orientación norte', 'Expensas $78.000'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20el%20depto%20de%203%20ambientes%20en%20Liniers%20%28USD%2078.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/17468082-liniers-depto-3amb', fotos: 27, w: 810, h: 1080
  },
  {
    id: 'p4', tipo: 'Casa', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: true,
    direccion: 'Carhue 300', precio: 150000, moneda: 'USD', expensas: null,
    ambientes: 4, dormitorios: 3, banios: 2, m2: 135, antiguedad: null,
    apto_credito: false, cochera: true,
    titulo: 'Casa de 3 dormitorios con cochera', badge: 'Cochera',
    descripcion: 'Casa de 4 ambientes en Carhue al 300, Liniers: 135 m² cubiertos, 3 dormitorios, 2 baños y cochera.',
    tags: ['Casa', '3 dormitorios', 'Cochera'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20la%20casa%20de%204%20ambientes%20en%20Liniers%20%28USD%20150.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/18734269-liniers-casa-4amb', fotos: 36, w: 1600, h: 1200
  },
  {
    id: 'p5', tipo: 'Casa', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Ibarrola 6900', precio: 200000, moneda: 'USD', expensas: null,
    ambientes: 5, dormitorios: 4, banios: 2, m2: 167, antiguedad: 57,
    apto_credito: true, cochera: true,
    titulo: 'Casa de 5 ambientes, ex municipal, salida a 2 calles', badge: 'Buena renta',
    descripcion: 'Ex municipal de 5 ambientes en Ibarrola al 6900, con salida a dos calles: 167 m², 4 dormitorios, 2 baños, cochera. Se encuentra bajo contrato de alquiler: buena renta.',
    tags: ['4 dormitorios', 'Cochera', 'Alquilada · buena renta'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20la%20casa%20de%205%20ambientes%20en%20Liniers%20%28USD%20200.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/13062672-liniers-casa-5amb', fotos: 28, w: 810, h: 1080
  },
  {
    id: 'p6', tipo: 'Casa', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Montiel 1100', precio: 230000, moneda: 'USD', expensas: null,
    ambientes: 4, dormitorios: 3, banios: 1, m2: 150, antiguedad: 31,
    apto_credito: true, cochera: true,
    titulo: 'Casa en dos plantas sobre lote propio de 8,66 × 16,7', badge: 'Apto crédito',
    descripcion: 'Casa en dos plantas sobre lote propio de 8,66 × 16,7 m: 150 m² cubiertos, 3 dormitorios, 1 baño, cochera y 31 años de antigüedad. Apta crédito.',
    tags: ['3 dormitorios', 'Lote propio', '31 años'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20la%20casa%20de%204%20ambientes%20en%20Liniers%20%28USD%20230.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/21033231-liniers-casa-4amb', fotos: 44, w: 1280, h: 960
  },
  {
    id: 'p7', tipo: 'Casa', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Pieres 300', precio: 280000, moneda: 'USD', expensas: null,
    ambientes: 4, dormitorios: 3, banios: 2, m2: 140, antiguedad: null,
    apto_credito: true, cochera: true,
    titulo: 'Casa de 3 dormitorios con cochera', badge: 'Apto crédito',
    descripcion: 'Casa de 4 ambientes en Pieres al 300, Liniers: 140 m² cubiertos, 3 dormitorios, 2 baños, cochera y apta crédito hipotecario.',
    tags: ['3 dormitorios', 'Cochera', 'Apto crédito'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20la%20casa%20de%204%20ambientes%20en%20Liniers%20%28USD%20280.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/18607506-liniers-casa-4amb', fotos: 9, w: 720, h: 1031
  },
  {
    id: 'p8', tipo: 'Terreno', operacion: 'venta', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    direccion: 'Pieres 300', precio: 280000, moneda: 'USD', expensas: null,
    ambientes: null, dormitorios: null, banios: null, m2: 246, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Terreno de 246 m² en Liniers', badge: 'Terreno',
    descripcion: 'Terreno de 246 m² en Pieres al 300, Liniers. Consultar condiciones y posibilidad de compra junto a la casa lindera (misma dirección).',
    tags: ['Lote propio', 'Liniers', 'A consultar'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola%21%20Me%20interesa%20el%20terreno%20de%20Pieres%20300%2C%20Liniers%20%28USD%20280.000%29.%20Est%C3%A1%20disponible%3F',
    carpeta: 'fotos/venta/18607507-liniers-terreno', fotos: 9, w: 720, h: 1031
  },

  /* ── Alquileres (fotos/alquiler) ── */
  {
    id: 'a1', tipo: 'Departamento', operacion: 'alquiler', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    precio: 400000, moneda: 'ARS', expensas: null,
    ambientes: 2, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 2 ambientes en alquiler en Liniers', badge: '',
    descripcion: 'Departamento de 2 ambientes en alquiler en Liniers. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Departamento', '2 ambientes', 'Liniers'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20depto%20de%202%20ambientes%20en%20alquiler%20en%20Liniers%20(%24%20400.000).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/19459535-liniers-depto-2amb', fotos: 20, w: 960, h: 1280
  },
  {
    id: 'a2', tipo: 'Departamento', operacion: 'alquiler', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    precio: 680000, moneda: 'ARS', expensas: null,
    ambientes: 1, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 1 ambiente en alquiler en Liniers', badge: '',
    descripcion: 'Departamento de 1 ambiente en alquiler en Liniers. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Departamento', '1 ambiente', 'Liniers'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20depto%20de%201%20ambiente%20en%20alquiler%20en%20Liniers%20(%24%20680.000).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/20892717-liniers-depto-1amb', fotos: 18, w: 960, h: 1280
  },
  {
    id: 'a3', tipo: 'Departamento', operacion: 'alquiler', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    precio: 700000, moneda: 'ARS', expensas: null,
    ambientes: 2, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 2 ambientes en alquiler en Liniers', badge: '',
    descripcion: 'Departamento de 2 ambientes en alquiler en Liniers. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Departamento', '2 ambientes', 'Liniers'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20depto%20de%202%20ambientes%20en%20alquiler%20en%20Liniers%20(%24%20700.000).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/20881568-liniers-depto-2amb', fotos: 19, w: 960, h: 1280
  },
  {
    id: 'a4', tipo: 'Departamento', operacion: 'alquiler', barrio: 'Liniers', barrio_slug: 'liniers',
    destacada: false,
    precio: 750000, moneda: 'ARS', expensas: null,
    ambientes: 2, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 2 ambientes en alquiler en Liniers', badge: '',
    descripcion: 'Departamento de 2 ambientes en alquiler en Liniers. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Departamento', '2 ambientes', 'Liniers'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20depto%20de%202%20ambientes%20en%20alquiler%20en%20Liniers%20(%24%20750.000).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/21019246-liniers-depto-2amb', fotos: 23, w: 960, h: 1280
  },
  {
    id: 'a5', tipo: 'Departamento', operacion: 'alquiler', barrio: 'Floresta', barrio_slug: 'floresta',
    destacada: true,
    precio: 1000000, moneda: 'ARS', expensas: null,
    ambientes: 4, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Departamento de 4 ambientes en alquiler en Floresta', badge: '',
    descripcion: 'Departamento de 4 ambientes en alquiler en Floresta. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Departamento', '4 ambientes', 'Floresta'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20depto%20de%204%20ambientes%20en%20alquiler%20en%20Floresta%20(%24%201.000.000).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/18628089-floresta-depto-4amb', fotos: 32, w: 1200, h: 1600
  },
  {
    id: 'a6', tipo: 'Galpón', operacion: 'alquiler', barrio: 'Villa Santa Rita', barrio_slug: 'villa-santa-rita',
    destacada: false,
    precio: 3500, moneda: 'USD', expensas: null,
    ambientes: null, dormitorios: null, banios: null, m2: null, antiguedad: null,
    apto_credito: false, cochera: false,
    titulo: 'Galpón en alquiler en Villa Santa Rita', badge: '',
    descripcion: 'Galpón en alquiler en Villa Santa Rita. Consultá disponibilidad, condiciones y requisitos por WhatsApp.',
    tags: ['Galpón', 'Sin ambientes', 'Villa Santa Rita'],
    wa: 'https://wa.me/54911XXXXXXXX?text=Hola!%20Me%20interesa%20el%20galp%C3%B3n%20en%20alquiler%20en%20Villa%20Santa%20Rita%20(USD%203.500).%20%C2%BFEst%C3%A1%20disponible%3F',
    carpeta: 'fotos/alquiler/18314734-villa-santa-rita-galpon', fotos: 27, w: 3825, h: 2869
  }
];