# REQ4: Baja Lógica e Integridad Referencial

## Descripción
El sistema debe proveer un mecanismo de inactivación o "baja lógica" para las entidades principales en lugar de eliminarlas físicamente de la base de datos. Esto es necesario para preservar el historial transaccional y mantener la integridad referencial.

## Criterios de Aceptación
1. Al eliminar un registro (Proveedor o Producto), su estado debe cambiar a inactivo (`active = false`).
2. El sistema debe impedir la inactivación de un Proveedor si este posee Productos activos asociados, lanzando una excepción de integridad.
3. Las consultas generales y listados de la aplicación solo deben retornar registros que se encuentren en estado activo.

## Entidades Relacionadas
- **Product**: Campo `active` (boolean).
- **Supplier**: Campo `active` (boolean).

## Diagrama de Flujo de Baja Lógica

```mermaid
sequenceDiagram
    actor Admin
    participant API as API Controller
    participant SVC as Service Layer
    participant DB as Database

    Admin->>API: DELETE /api/suppliers/{id}
    API->>SVC: inactivateSupplier(id)
    SVC->>DB: COUNT products WHERE supplier_id = id AND active = true
    DB-->>SVC: count
    
    alt count > 0
        SVC-->>API: DataIntegrityViolationException
        API-->>Admin: 400 Bad Request (Existen productos vinculados)
    else count == 0
        SVC->>DB: UPDATE suppliers SET active = false WHERE id = id
        DB-->>SVC: Success
        SVC-->>API: OK
        API-->>Admin: 200/204 No Content
    end
```
