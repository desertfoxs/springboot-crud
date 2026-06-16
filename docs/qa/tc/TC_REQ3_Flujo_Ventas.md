# Casos de Prueba - REQ3: Flujo de Ventas (Flujo UI Natural)

**Módulo**: Ventas y Finanzas
**Asociado a**: REQ3 / HU3

---

| ID | TC-010 |
| :--- | :--- |
| **Título** | Generación de Venta PENDIENTE desde el Carrito |
| **Precondiciones** | El producto "Prod A" tiene 50 unidades en stock. |
| **Pasos** | 1. Ir a la sección "Nueva Venta" o "Punto de Venta".<br>2. Buscar "Prod A" y asignarle una cantidad de 10.<br>3. Hacer clic en "Agregar al Carrito".<br>4. Hacer clic en "Confirmar Venta". |
| **Resultado Esperado**| El sistema redirige al listado general de Ventas. La venta recién generada debe aparecer en la tabla con una etiqueta o placa visual clara que diga "PENDIENTE". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-011 |
| :--- | :--- |
| **Título** | Pago en UI y descuento automático de stock |
| **Precondiciones** | Existe una venta en estado PENDIENTE por 10 unidades de "Prod A". |
| **Pasos** | 1. En la lista de Ventas, hacer clic en el botón "Pagar" de la venta pendiente.<br>2. Confirmar la acción en el diálogo emergente.<br>3. Navegar a la sección "Productos" y buscar "Prod A". |
| **Resultado Esperado**| La venta cambia visualmente a estado "PAGADA". En la tabla de productos, el stock de "Prod A" se muestra disminuido (de 50 pasa a mostrar 40). |
| **Estado** | 📝 Pendiente |

---

| ID | TC-012 |
| :--- | :--- |
| **Título** | Fallo visual al intentar Pagar sin stock suficiente |
| **Precondiciones** | El stock real de "Prod A" es de 5 unidades. Se tiene una venta PENDIENTE por 10 unidades. |
| **Pasos** | 1. Ir a la sección "Ventas".<br>2. Hacer clic en "Pagar" en la venta pendiente y confirmar. |
| **Resultado Esperado**| El sistema aborta el pago y muestra una alerta en pantalla advirtiendo que hay "Stock Insuficiente". El estado de la venta se mantiene intacto en "PENDIENTE". |
| **Estado** | 📝 Pendiente |

---

| ID | TC-013 |
| :--- | :--- |
| **Título** | Cancelación de venta PAGADA (Retorno de stock visual) |
| **Precondiciones** | Existe una venta PAGADA por 10 unidades. El stock actual del producto en pantalla marca 40. |
| **Pasos** | 1. En la tabla de Ventas, hacer clic en el botón "Cancelar" para esa venta.<br>2. Confirmar la advertencia de anulación.<br>3. Ir a la sección "Productos". |
| **Resultado Esperado**| La venta se marca como "CANCELADA" (usualmente en rojo o gris). Al revisar los productos, el stock debe haber subido a 50 de forma automática. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-014 |
| :--- | :--- |
| **Título** | Cancelación de venta PENDIENTE (Sin efecto en stock) |
| **Precondiciones** | Existe una venta PENDIENTE por 10 unidades. El stock base está en 50. |
| **Pasos** | 1. Hacer clic en "Cancelar" en la venta pendiente y confirmar.<br>2. Ir a la sección "Productos". |
| **Resultado Esperado**| El estado de la venta se actualiza visualmente a "CANCELADA". El stock del producto en la grilla no sufre cambios, manteniéndose en 50. |
| **Estado** | 📝 Pendiente |
