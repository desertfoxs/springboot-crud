# Casos de Prueba - REQ1: Gestión de Stock (Flujo UI Natural)

**Módulo**: Inventario
**Asociado a**: REQ1 / HU1

---

| ID | TC-001 |
| :--- | :--- |
| **Título** | Alta exitosa de producto con stock válido |
| **Precondiciones** | Sesión iniciada. El usuario se encuentra en el dashboard principal. |
| **Pasos** | 1. Ir a la sección "Productos".<br>2. Hacer clic en el botón "Nuevo Producto".<br>3. Llenar el campo "Nombre" con "Prod A".<br>4. Llenar el campo "Cantidad" con el valor "10".<br>5. Seleccionar un proveedor de la lista y hacer clic en "Guardar". |
| **Resultado Esperado**| El producto "Prod A" debe aparecer visible en la tabla principal de productos. El sistema debe mostrar una notificación visual indicando "Producto creado exitosamente". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-002 |
| :--- | :--- |
| **Título** | Rechazo de creación de producto con stock negativo |
| **Precondiciones** | El usuario tiene el formulario de "Nuevo Producto" abierto. |
| **Pasos** | 1. Llenar los campos básicos del producto.<br>2. Ingresar la cantidad "-5" en el campo de stock.<br>3. Hacer clic en "Guardar". |
| **Resultado Esperado**| El sistema debe bloquear la acción. Se debe mostrar un mensaje de error en pantalla indicando que "El stock no puede ser negativo" y el formulario no debe cerrarse. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-003 |
| :--- | :--- |
| **Título** | Consulta visual de stock actual |
| **Precondiciones** | El producto "Prod A" existe previamente con 10 unidades. |
| **Pasos** | 1. Ir a la sección "Productos".<br>2. Escribir "Prod A" en la barra de búsqueda para filtrar la tabla. |
| **Resultado Esperado**| En la fila correspondiente a "Prod A", la columna etiquetada como "Stock" debe mostrar claramente el valor "10". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-004 |
| :--- | :--- |
| **Título** | Actualización manual exitosa de stock |
| **Precondiciones** | El usuario se encuentra viendo la lista de productos. |
| **Pasos** | 1. Hacer clic en el botón "Editar" (o ícono de lápiz) en la fila del "Prod A".<br>2. Cambiar el valor del campo cantidad a "15".<br>3. Hacer clic en "Actualizar". |
| **Resultado Esperado**| El modal o formulario se cierra. La tabla de productos se refresca y ahora muestra el valor "15" en la columna de stock del "Prod A". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-005 |
| :--- | :--- |
| **Título** | Rechazo de actualización manual visual con stock negativo |
| **Precondiciones** | El usuario tiene abierto el modal de edición de un producto existente. |
| **Pasos** | 1. Reemplazar la cantidad actual por "-2".<br>2. Hacer clic en "Actualizar". |
| **Resultado Esperado**| El sistema debe impedir la actualización y mostrar un mensaje de advertencia visual (ej. texto en rojo) debajo del campo de cantidad. |
| **Estado** | 📝 Pendiente |
