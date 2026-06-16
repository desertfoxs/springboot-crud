# Historia de Usuario 5: Filtros y Paginación de Registros

**ID**: HU005 | **Requerimiento**: [REQ5](../requerimientos/REQ5_filtros_paginacion.md) | **Estado**: 📝 PENDIENTE

## Resumen de Implementación
- Uso de `Pageable` y `Page<T>` en los repositorios de Spring Data JPA.
- Implementación de JPA Specifications o consultas `@Query` para filtrado dinámico.
- Inclusión de parámetros `page`, `size`, `startDate` y `endDate` en los controladores REST.

## Descripción
Como Gerente,  
quiero poder filtrar listados de ventas por rangos de fecha y ver los resultados paginados,  
para poder analizar la información de manera eficiente sin sobrecargar el sistema.

## Criterios de Aceptación

### Escenario 1: Paginación de catálogo extenso
**Dado** un inventario con más de 100 productos,  
**Cuando** el usuario solicita el listado con tamaño de página 20,  
**Entonces** el sistema debe devolver solo los primeros 20 registros junto con la metadata de paginación (total de páginas, página actual).

### Escenario 2: Filtrado de ventas por rango de fechas
**Dado** que existen ventas registradas en distintos meses,  
**Cuando** el gerente aplica un filtro indicando "Fecha Inicio" y "Fecha Fin",  
**Entonces** el sistema debe devolver únicamente las ventas que hayan ocurrido dentro de ese rango temporal (inclusive).

### Escenario 3: Filtro sin resultados
**Dado** el listado de ventas,  
**Cuando** se aplica un filtro de fechas en el cual no hubo transacciones,  
**Entonces** el sistema debe retornar una lista vacía y código 200 OK, sin lanzar errores.
