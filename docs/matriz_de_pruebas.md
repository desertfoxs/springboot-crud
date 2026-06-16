# Matriz de Pruebas E2E - Proyecto Spring Boot & Angular CRUD

Este documento contiene la **Matriz de Pruebas** del proyecto, detallando los requerimientos evaluados, el paso a paso diseñado para cada caso de prueba (TC) y el estado final de su ejecución/automatización en Playwright.

---

## REQ1: Gestión de Stock (Inventario)

| ID | Título | Pasos | Resultado Esperado | Estado de Automatización |
| :--- | :--- | :--- | :--- | :--- |
| **TC-001** | Alta exitosa de producto con stock válido | 1. Ir a "Inventario".<br>2. Clic en "Añadir Producto".<br>3. Ingresar nombre único, stock válido (>0), precio y proveedor.<br>4. Clic en "Guardar Producto". | El producto se guarda correctamente y se visualiza en la tabla de inventario con sus datos correspondientes. | **Ejecutado (Passed)** |
| **TC-002** | Rechazo de creación de producto con stock negativo | 1. Ir a "Inventario" > "Añadir Producto".<br>2. Ingresar un stock negativo (ej. `-5`).<br>3. Completar datos requeridos.<br>4. Clic en "Guardar Producto". | El sistema bloquea el guardado y muestra en pantalla la alerta de error: *"El stock no puede ser negativo."* | **Ejecutado (Passed)** |
| **TC-003** | Consulta visual de stock actual | 1. Ir a "Inventario".<br>2. Localizar el producto en la tabla.<br>3. Revisar la columna "Stock". | El stock del producto se renderiza de forma legible (ej. *"10 Unid."*) y con el color de badge adecuado. | **Ejecutado (Passed)** |
| **TC-004** | Actualización manual exitosa de stock | 1. Ir a "Inventario".<br>2. Clic en "Editar" en la fila del producto.<br>3. Cambiar el stock actual a un nuevo valor positivo.<br>4. Clic en "Guardar". | La tabla de inventario se actualiza y muestra el nuevo stock modificado inmediatamente. | **Ejecutado (Passed)** |
| **TC-005** | Rechazo de actualización manual con stock negativo | 1. Ir a "Inventario" > "Editar" del producto.<br>2. Ingresar stock negativo (ej. `-2`).<br>3. Clic en "Guardar Producto". | La edición es abortada y se renderiza el error: *"El stock no puede ser negativo."* en pantalla. | **Ejecutado (Passed)** |

---

## REQ2: Gestión de Proveedores

| ID | Título | Pasos | Resultado Esperado | Estado de Automatización |
| :--- | :--- | :--- | :--- | :--- |
| **TC-006** | Alta exitosa de proveedor | 1. Ir a "Proveedores".<br>2. Clic en "Nuevo Proveedor".<br>3. Ingresar nombre, contacto y dirección.<br>4. Clic en "Registrar". | El proveedor se crea y se visualiza en la grilla. Aparece una alerta verde de éxito. | **Ejecutado (Passed)** |
| **TC-007** | Creación de producto bloqueada por falta de proveedor | 1. Ir a "Inventario" > "Añadir Producto".<br>2. Completar nombre, precio y stock.<br>3. Dejar el selector de proveedores vacío.<br>4. Clic en "Guardar". | Se cancela la operación y se muestra la alerta: *"Debe seleccionar un proveedor de la lista."* | **Ejecutado (Passed)** |
| **TC-008** | Verificación de opciones en dropdown de proveedores | 1. Ir a "Inventario" > "Añadir Producto".<br>2. Desplegar el selector "Proveedor". | El proveedor recién creado aparece disponible como opción seleccionable y no vacía. | **Ejecutado (Passed)** |
| **TC-009** | Listar productos por proveedor en Detalle | 1. Ir a "Proveedores".<br>2. Clic en "Ver Detalle" de un proveedor. | Se abre una pantalla listando los productos asociados al proveedor. | **Omitido (Skipped)**<br>*Motivo: Funcionalidad no desarrollada en el frontend.* |

---

## REQ3: Flujo de Ventas

| ID | Título | Pasos | Resultado Esperado | Estado de Automatización |
| :--- | :--- | :--- | :--- | :--- |
| **TC-010** | Generación de Venta PENDIENTE desde el Carrito | 1. Ir a "Ventas" > "Nueva venta".<br>2. Buscar y agregar producto.<br>3. Aumentar cantidad a 10.<br>4. Clic en "Finalizar pedido". | Se redirige al monitor y la venta se lista en la columna "Pendiente" con la cantidad y nombre del producto correctos. | **Ejecutado (Passed)** |
| **TC-011** | Pago en UI y descuento automático de stock | 1. Ir a "Ventas" > "Monitor".<br>2. Clic en "Marcar como pagada" en la tarjeta de la venta pendiente.<br>3. Ir a "Inventario" y verificar stock del producto. | La tarjeta pasa a la columna "Pagada". El stock del producto en inventario disminuye en la cantidad vendida. | **Ejecutado (Passed)** |
| **TC-012** | Fallo visual al intentar Pagar sin stock suficiente | 1. Crear venta pendiente por 10 unidades de un producto con stock 5.<br>2. Ir al Monitor y hacer clic en "Marcar como pagada". | Se aborta el cobro, la venta sigue "Pendiente" y se muestra una notificación de error en pantalla. | **Ejecutado (Passed)** |
| **TC-013** | Cancelación de venta PAGADA (Retorno de stock) | 1. Ir al Monitor de Ventas.<br>2. Clic en "Cancelar" de una venta "Pagada".<br>3. Confirmar la cancelación.<br>4. Ir a "Inventario" y revisar stock. | La venta pasa a la columna "Cancelada". El stock descontado previamente es repuesto y devuelto al inventario. | **Ejecutado (Passed)** |
| **TC-014** | Cancelación de venta PENDIENTE (Sin efecto en stock) | 1. Crear venta pendiente.<br>2. Clic en "Cancelar" de la venta pendiente en el Monitor y confirmar.<br>3. Verificar stock del producto. | La venta pasa a "Cancelada". El stock del producto no se ve alterado (ya que nunca fue descontado). | **Ejecutado (Passed)** |

---

## REQ4: Baja Lógica e Integridad Referencial

| ID | Título | Pasos | Resultado Esperado | Estado de Automatización |
| :--- | :--- | :--- | :--- | :--- |
| **TC-015** | Baja exitosa de Proveedor desde la grilla | 1. Ir a "Proveedores".<br>2. Clic en el botón "Eliminar" (tacho de basura) de un proveedor sin productos.<br>3. Clic en "Eliminar" en el modal de confirmación. | El proveedor desaparece de la grilla de listado inmediatamente. | **Ejecutado (Passed)** |
| **TC-016** | Bloqueo visual al intentar dar de baja Proveedor con productos | 1. Ir a "Proveedores".<br>2. Clic en "Eliminar" en un proveedor con productos asociados.<br>3. Confirmar la eliminación en el modal. | El proveedor sigue en la tabla y se despliega un diálogo con el mensaje: *"No se pudo eliminar el proveedor. Verifique si tiene productos asociados."* | **Ejecutado (Passed)** |
| **TC-017** | Consultas en catálogo excluyen inactivos | 1. Ir a "Inventario".<br>2. Clic en "Eliminar" en la fila de un producto temporal.<br>3. Confirmar el borrado. | El producto desaparece de la tabla de inventario y no se renderiza más en el catálogo. | **Ejecutado (Passed)** |
| **TC-018** | Baja de producto no rompe facturas antiguas | 1. Ubicar una venta antigua que contiene un producto borrado.<br>2. Clic en "Ver Detalle". | La factura se carga perfectamente mostrando legibles el nombre histórico y precio del producto eliminado. | **Omitido (Skipped)**<br>*Motivo: Base de datos borra físicamente los productos, lo cual está bloqueado por restricciones si hay ventas.* |

---

## REQ5: Filtros y Paginación

| ID | Título | Pasos | Resultado Esperado | Estado de Automatización |
| :--- | :--- | :--- | :--- | :--- |
| **TC-019** | Verificación visual de paginación de productos | 1. Ir a la sección "Productos" / "Inventario".<br>2. Observar la cantidad de filas y los botones de página inferiores. | La tabla contiene un límite de 10 productos y el botón "Siguiente" está visible si hay más productos. | **Omitido (Skipped)**<br>*Motivo: Funcionalidad de paginación de productos no implementada.* |
| **TC-020** | Navegación a otra página de resultados | 1. Estando en la primera página de Productos, hacer clic en "Siguiente" o en la página "2". | La grilla se refresca con los productos del 11 al 20 y el texto informativo del paginador se actualiza. | **Omitido (Skipped)**<br>*Motivo: Funcionalidad de paginación de productos no implementada.* |
| **TC-021** | Filtrar ventas usando el Selector de Fechas | 1. Ir a "Ventas" / "Monitor".<br>2. Ingresar fechas de inicio y fin en el selector.<br>3. Clic en "Filtrar". | La lista de ventas se filtra mostrando únicamente las facturas creadas dentro del rango temporal. | **Omitido (Skipped)**<br>*Motivo: Funcionalidad de filtrado de ventas por fecha no implementada.* |
| **TC-022** | Manejo de vista vacía al filtrar sin coincidencias | 1. En el filtro de fecha de Ventas, ingresar un rango de fechas muy antiguo (ej: año 2000).<br>2. Clic en "Filtrar". | La lista queda vacía y en el centro se renderiza el aviso *"No se encontraron ventas en este rango de fechas"*. | **Omitido (Skipped)**<br>*Motivo: Funcionalidad de filtrado de ventas por fecha no implementada.* |
