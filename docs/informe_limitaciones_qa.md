# Informe de Limitaciones de Pruebas de QA - REQ4 y REQ5

Este informe detalla las limitaciones técnicas encontradas en el desarrollo y la base de datos de la aplicación durante la fase de automatización de pruebas de extremo a extremo (E2E) con Playwright. Explica por qué ciertos casos de prueba correspondientes a los requisitos **REQ4 (Baja Lógica)** y **REQ5 (Filtros y Paginación)** no pudieron ser completamente probados en la interfaz de usuario de manera convencional y debieron marcarse como omitidos (`test.skip`).

---

## 1. Módulo REQ4: Baja Lógica e Integridad Referencial

### Contexto
La especificación de pruebas para REQ4 asume un flujo de baja lógica en los productos, permitiendo que un producto inactivo ya no figure en el catálogo pero mantenga la consistencia al consultar transacciones históricas (facturas o ventas antiguas).

### Limitaciones Técnicas Encontradas
1. **Borrado Físico de Productos**: 
   En el backend, el servicio `ProductService.deleteProduct(id)` ejecuta directamente un borrado físico en la base de datos a través de `repository.deleteById(id)`. No existe un campo booleano de estado (por ejemplo, `active` o `enabled`) en la entidad `Product` para gestionar una baja lógica.
2. **Restricción de Integridad Referencial (MySQL)**: 
   La entidad `SaleItem` (artículos vendidos) mantiene una relación `@ManyToOne` obligatoria con `Product` mediante una clave foránea no nula (`product_id`). 
   * Si se intenta eliminar físicamente un producto que posee ventas registradas, la base de datos MySQL bloquea la operación y lanza una excepción de integridad referencial (`foreign key constraint violation`).
   * Si el producto no tiene ventas, se elimina por completo de la base de datos.
3. **Impacto en el Caso de Prueba TC-018 ("Baja de producto no rompe facturas antiguas")**:
   Dado que no hay un mecanismo de baja lógica y que las restricciones de clave foránea impiden eliminar un producto con ventas asociadas, es físicamente imposible tener un producto borrado y, al mismo tiempo, visualizarlo en una venta histórica. Por este motivo, el test `TC-018` fue marcado como omitido (`test.skip`).

---

## 2. Módulo REQ5: Filtros y Paginación

### Contexto
La especificación de pruebas para REQ5 busca asegurar la correcta experiencia de usuario al paginar listas grandes de productos (limitar a 10 productos por pantalla y navegar por páginas) y al filtrar el historial de ventas por rango de fechas (desde/hasta).

### Limitaciones Técnicas Encontradas
1. **Ausencia de Paginación en Productos**: 
   * **Backend**: El controlador `ProductController.findAllProducts()` recupera la colección completa de la base de datos sin recibir parámetros de paginación (`Pageable`).
   * **Frontend**: El componente `InventoryListComponent` muestra todos los productos retornados de forma directa en una única tabla continua y carece de controles visuales de paginación (botones de página, "Siguiente", "Anterior", o etiquetas de estado de registros).
   * **Impacto en TC-019 y TC-020**: No hay controles de paginación para interactuar. Ambos tests se marcaron como omitidos (`test.skip`).
2. **Ausencia de Filtros de Fecha en Ventas**:
   * **Backend**: El endpoint de listado de ventas (`SaleController.getAll()`) no posee parámetros de consulta para filtrar el historial de ventas por rangos de fecha.
   * **Frontend**: La pantalla del monitor de ventas (`SaleBoardComponent`) renderiza las tarjetas de ventas agrupadas por estado, pero no contiene componentes de selección de fecha (inputs de tipo fecha "Inicio" y "Fin") ni botones de filtrado temporal.
   * **Impacto en TC-021 y TC-022**: Al no existir la interfaz gráfica de filtrado ni el soporte en la API, las interacciones de filtrado de ventas y las validaciones de vistas vacías no pueden ser automatizadas y los tests se configuraron como omitidos (`test.skip`).

---

## 3. Recomendaciones de Mejora

Para cumplir completamente con los requisitos y permitir que las pruebas E2E automatizadas verifiquen estas funcionalidades en el futuro, se sugiere realizar las siguientes modificaciones de desarrollo:

1. **Para la Baja Lógica (REQ4)**:
   * Agregar un campo booleano `active` en la entidad `Product`.
   * Modificar el método de borrado para cambiar `active = false` en lugar de invocar `deleteById()`.
   * Filtrar los productos inactivos en el catálogo público, pero permitir que sigan cargándose al consultar las ventas anteriores en `SaleItem`.
2. **Para la Paginación (REQ5 - Productos)**:
   * Configurar `Pageable` de Spring Data JPA en `ProductController.findAllProducts()`.
   * Implementar un componente paginador en `InventoryListComponent` (similar al utilizado en la sección estática de facturas `InvoiceListComponent`).
3. **Para el Filtro de Ventas (REQ5 - Ventas)**:
   * Añadir parámetros `@RequestParam` de fechas opcionales en `SaleController.getAll()`.
   * Agregar inputs de tipo fecha en la barra superior de `SaleBoardComponent` y conectar la llamada HTTP al filtro del backend.
