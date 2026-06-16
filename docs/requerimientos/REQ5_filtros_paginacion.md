# REQ5: Filtros y Paginación de Registros

## Descripción
El sistema debe proveer capacidades de paginación para manejar volúmenes grandes de datos en el catálogo de productos y registros de ventas, además de permitir filtrar listas mediante parámetros dinámicos como rangos de fechas.

## Criterios de Aceptación
1. Los endpoints de listado (Productos, Ventas) deben aceptar parámetros de paginación (`page`, `size`) y devolver metadatos asociados.
2. El endpoint de ventas debe permitir filtrar registros indicando una fecha de inicio y una fecha de fin.
3. Las consultas deben optimizarse a nivel de base de datos devolviendo únicamente los registros correspondientes a la página solicitada.

## Entidades Relacionadas
- **Product**: Aplicación de `Pageable`.
- **Sale**: Aplicación de `Pageable` y filtros por campo de fecha (ej. `createdAt`).

## Diagrama de Flujo de Filtrado y Paginación

```mermaid
sequenceDiagram
    actor User
    participant API as API Controller
    participant SVC as Service Layer
    participant DB as Database

    User->>API: GET /api/sales?startDate=2026-01-01&endDate=2026-12-31&page=0&size=20
    API->>SVC: getSalesByDateRange(start, end, pageable)
    SVC->>DB: SELECT * FROM sales WHERE date BETWEEN start AND end LIMIT 20 OFFSET 0
    DB-->>SVC: Lista de Ventas (Página 1) + Total Count
    SVC-->>API: Page<Sale>
    API-->>User: 200 OK (JSON con content y page metadata)
```
