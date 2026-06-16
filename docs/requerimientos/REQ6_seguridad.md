# REQ6: Autenticación y Control de Accesos (RBAC)

## Descripción
El sistema debe asegurar que todas las operaciones sensibles estén protegidas mediante autenticación y autorización basada en roles. Solo los usuarios con permisos adecuados podrán realizar acciones específicas (como alta de proveedores o modificaciones de stock).

## Criterios de Aceptación
1. Todo acceso a los endpoints de la API (excepto login/registro) requiere la presentación de un token JWT válido.
2. Un usuario no autenticado recibirá una respuesta de tipo `401 Unauthorized`.
3. Un usuario que intenta acceder a un recurso para el cual no tiene los privilegios de su rol recibirá un error `403 Forbidden`.
4. El sistema debe distinguir entre roles como `ADMIN`, `MANAGER` y `OPERATOR`.

## Entidades Relacionadas
- **User / AuthUser**: Campos `username`, `password` (encriptada), `roles`.
- **Role**: Entidad o Enum que define los privilegios.

## Diagrama de Flujo de Autenticación y Autorización

```mermaid
sequenceDiagram
    actor Usuario
    participant API as API Rest / Security Filter
    participant JWT as JWT Provider
    participant SVC as Service Layer
    
    Usuario->>API: POST /api/login (credentials)
    API->>JWT: Validar credentials
    JWT-->>API: Token JWT generado (con Roles)
    API-->>Usuario: 200 OK (Retorna Token)

    Usuario->>API: POST /api/suppliers (Header: Bearer Token)
    API->>JWT: Validar firma y expiración
    JWT-->>API: Token válido + Role extraído
    
    alt Tiene ROLE_ADMIN o ROLE_MANAGER
        API->>SVC: createSupplier()
        SVC-->>API: Success
        API-->>Usuario: 201 Created
    else Solo tiene ROLE_OPERATOR
        API-->>Usuario: 403 Forbidden (Acceso denegado)
    end
```
