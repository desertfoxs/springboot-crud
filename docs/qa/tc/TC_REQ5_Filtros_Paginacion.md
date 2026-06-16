# Casos de Prueba - REQ5: Filtros y Paginación (Flujo UI Natural)

**Módulo**: Reportes y Catálogo
**Asociado a**: REQ5 / HU5

---

| ID | TC-019 |
| :--- | :--- |
| **Título** | Verificación visual de paginación de productos |
| **Precondiciones** | La base de datos tiene cargados más de 20 productos de prueba. |
| **Pasos** | 1. Ir a la sección "Productos".<br>2. Observar la cantidad de filas que arroja la tabla y los controles de paginación inferiores. |
| **Resultado Esperado**| La tabla debe contener estrictamente 10 filas de productos (o el límite establecido por el tamaño de página). El botón de "Página Siguiente" debe estar habilitado y visible. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-020 |
| :--- | :--- |
| **Título** | Navegación a otra página de resultados |
| **Precondiciones** | El usuario se encuentra en la primera página de la lista de productos. |
| **Pasos** | 1. Hacer clic en el botón "Siguiente" o en el número "2" del paginador.<br>2. Aguardar a que la grilla recargue. |
| **Resultado Esperado**| La tabla refresca su contenido mostrando el siguiente bloque de productos. El texto descriptivo del paginador se actualiza (por ejemplo, mostrando "Registros del 11 al 20"). |
| **Estado** | 📝 Pendiente |

---

| ID | TC-021 |
| :--- | :--- |
| **Título** | Filtrar ventas usando el Selector de Fechas |
| **Precondiciones** | Se encuentran varias facturas de ventas registradas correspondientes al mes en curso. |
| **Pasos** | 1. Ir a la sección "Ventas".<br>2. Abrir el selector de fechas y escoger como "Inicio" el día 1 del mes y como "Fin" el día 30 o 31.<br>3. Hacer clic en el botón "Filtrar". |
| **Resultado Esperado**| La lista de ventas se acorta mostrando exclusivamente aquellas facturas que fueron emitidas dentro del bloque de tiempo especificado. |
| **Estado** | 📝 Pendiente |

---

| ID | TC-022 |
| :--- | :--- |
| **Título** | Manejo de vista vacía al filtrar sin coincidencias |
| **Precondiciones** | El usuario se encuentra en el listado de Ventas. |
| **Pasos** | 1. Utilizar los campos de filtro temporal para introducir un año muy antiguo (ej. el año 2000) donde no existen operaciones.<br>2. Hacer clic en "Filtrar". |
| **Resultado Esperado**| La tabla queda sin datos y en el medio de la misma se renderiza un aviso claro que dice "No se encontraron ventas en este rango de fechas" u otro mensaje de "Empty State" similar. |
| **Estado** | 📝 Pendiente |
