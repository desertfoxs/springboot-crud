# Casos de Prueba - REQ4: Baja Lógica e Integridad Referencial (Flujo UI Natural)

**Módulo**: Administración / Core
**Asociado a**: REQ4 / HU4

---

| ID | TC-015 |
| :--- | :--- |
| **Título** | Baja exitosa de Proveedor desde la grilla |
| **Precondiciones** | El usuario identifica en pantalla un proveedor que no tiene productos asociados. |
| **Pasos** | 1. Ir a la sección "Proveedores".<br>2. Hacer clic en el botón "Eliminar" (ícono de tacho de basura) en la fila de dicho proveedor.<br>3. Hacer clic en "Confirmar" en la ventana de advertencia. |
| **Resultado Esperado**| La fila correspondiente al proveedor desaparece de la tabla de listado. El sistema lanza una notificación de éxito indicando que el registro fue dado de baja. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-016 |
| :--- | :--- |
| **Título** | Bloqueo visual al intentar dar de baja Proveedor con productos |
| **Precondiciones** | Se tiene a la vista un proveedor que posee productos asignados y activos. |
| **Pasos** | 1. Hacer clic en el botón "Eliminar" de ese proveedor.<br>2. Confirmar la intención de borrado en el diálogo modal. |
| **Resultado Esperado**| El proveedor no desaparece de la tabla. El sistema arroja un mensaje de error rojo indicando que "Existen productos vinculados" y cancela la operación de baja. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-017 |
| :--- | :--- |
| **Título** | Consultas en catálogo excluyen inactivos |
| **Precondiciones** | El "Prod B" fue eliminado/dado de baja recientemente. |
| **Pasos** | 1. Ir a la sección "Productos" o refrescar la pantalla.<br>2. Escribir "Prod B" en la caja de búsqueda. |
| **Resultado Esperado**| La tabla debe quedar vacía o indicar "No se encontraron resultados". El producto dado de baja no debe renderizarse bajo ninguna circunstancia en catálogos activos. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-018 |
| :--- | :--- |
| **Título** | Baja de producto no rompe facturas antiguas |
| **Precondiciones** | Ubicar una venta antigua en la sección de Ventas que contenga el "Prod B" (ahora inactivo). |
| **Pasos** | 1. Hacer clic en el botón "Ver Detalle" de la venta mencionada.<br>2. Revisar la tabla de artículos vendidos dentro de esa venta. |
| **Resultado Esperado**| La pantalla o factura virtual se carga perfectamente. El nombre y precio histórico del "Prod B" se muestran legibles sin arrojar errores visuales de campos "Null". |
| **Estado** | 📝 Pendiente |
