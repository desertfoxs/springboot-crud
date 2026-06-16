# Historia de Usuario 4: Baja Lógica e Integridad Referencial

**ID**: HU004 | **Requerimiento**: [REQ4](../requerimientos/REQ4_baja_logica.md) | **Estado**: 📝 PENDIENTE

## Resumen de Implementación
- Implementación de campo `active` (boolean) en entidades principales (Product, Supplier).
- Modificación de consultas JPA para filtrar registros inactivos (`@Where(clause = "active = true")` o custom queries).
- Manejo de excepciones de integridad referencial (`DataIntegrityViolationException`) al intentar eliminar entidades con relaciones activas.

## Descripción
Como Administrador del Sistema,  
quiero inactivar registros en lugar de eliminarlos físicamente,  
para mantener el historial de transacciones intacto y evitar errores de integridad en la base de datos.

## Criterios de Aceptación

### Escenario 1: Inactivación exitosa de un Proveedor
**Dado** un proveedor existente que no tiene productos asociados,  
**Cuando** el administrador solicita su eliminación o baja,  
**Entonces** el sistema debe cambiar su estado a inactivo en lugar de borrarlo físicamente, y no debe aparecer en los listados regulares.

### Escenario 2: Protección de Integridad al inactivar
**Dado** un proveedor que tiene uno o más productos activos asociados,  
**Cuando** el administrador intenta inactivarlo,  
**Entonces** el sistema debe rechazar la operación y mostrar un mensaje de error indicando que primero deben reasignarse o inactivarse los productos dependientes.

### Escenario 3: Consulta excluyendo inactivos
**Dado** que existen productos activos e inactivos en el sistema,  
**Cuando** el operador de ventas consulta el catálogo,  
**Entonces** el sistema solo debe devolver aquellos productos que estén en estado activo.
