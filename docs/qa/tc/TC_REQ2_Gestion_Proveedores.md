# Casos de Prueba - REQ2: Gestión de Proveedores (Flujo UI Natural)

**Módulo**: Proveedores
**Asociado a**: REQ2 / HU2

---

| ID | TC-006 |
| :--- | :--- |
| **Título** | Alta exitosa de proveedor visual |
| **Precondiciones** | El usuario inició sesión con rol de Encargado de Compras. |
| **Pasos** | 1. Ir a la sección "Proveedores" desde el menú de navegación.<br>2. Hacer clic en el botón "Agregar Proveedor".<br>3. Llenar el campo "Nombre" con "Distribuidora Central".<br>4. Hacer clic en "Guardar". |
| **Resultado Esperado**| El proveedor "Distribuidora Central" aparece listado en la grilla principal. Se muestra una alerta o tostada de confirmación de éxito. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-007 |
| :--- | :--- |
| **Título** | Creación de producto bloqueada por falta de proveedor |
| **Precondiciones** | El usuario se encuentra en la pantalla para crear un "Nuevo Producto". |
| **Pasos** | 1. Llenar todos los campos del formulario (nombre, precio, cantidad).<br>2. Dejar el menú desplegable de "Proveedor" vacío o en la opción "Seleccione...".<br>3. Hacer clic en "Guardar". |
| **Resultado Esperado**| El guardado es bloqueado por el sistema. El campo del proveedor se resalta en rojo con un mensaje que indica "Debe seleccionar un proveedor válido". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-008 |
| :--- | :--- |
| **Título** | Verificación de opciones en dropdown de proveedores |
| **Precondiciones** | El usuario se encuentra en la pantalla para crear un "Nuevo Producto". |
| **Pasos** | 1. Hacer clic en la lista desplegable correspondiente al campo "Proveedor". |
| **Resultado Esperado**| Las opciones mostradas en la lista deben coincidir exactamente con los proveedores previamente registrados en el sistema, sin mostrar IDs huérfanos o inválidos. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-009 |
| :--- | :--- |
| **Título** | Listar productos por proveedor en pantalla de Detalle |
| **Precondiciones** | Existen productos cargados que pertenecen a "Distribuidora Central". |
| **Pasos** | 1. Ir a la sección "Proveedores".<br>2. Hacer clic en el botón "Ver Detalle" en la fila de "Distribuidora Central".<br>3. Navegar a la pestaña o sección de "Productos Asociados". |
| **Resultado Esperado**| Se debe visualizar una tabla secundaria que liste correctamente todos los productos que fueron comprados o asociados a ese proveedor en particular. |
| **Estado** | 📝 Pendiente |
