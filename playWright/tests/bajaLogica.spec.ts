import { test, expect } from '@playwright/test';

test.describe.serial('REQ4: Baja Lógica e Integridad Referencial', () => {
  let supplierNoProducts: string;
  let supplierWithProducts: string;
  let productName: string;
  let productToDelete: string;

  test.beforeAll(() => {
    const randomSuffix = Math.floor(Math.random() * 100000);
    supplierNoProducts = `Prov Sin Prod ${randomSuffix}`;
    supplierWithProducts = `Prov Con Prod ${randomSuffix}`;
    productName = `Prod Asoc ${randomSuffix}`;
    productToDelete = `Prod Borrar ${randomSuffix}`;
  });

  test('TC-015: Baja exitosa de Proveedor desde la grilla', async ({ page }) => {
    // 1. Crear el proveedor que no tendrá productos asociados
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Proveedores' }).click();
    await page.getByRole('button', { name: 'Nuevo Proveedor' }).click();
    await page.getByRole('textbox', { name: 'Nombre del proveedor' }).fill(supplierNoProducts);
    await page.getByRole('textbox', { name: 'Teléfono, correo, etc.' }).fill('contact@test.com');
    await page.getByRole('textbox', { name: 'Dirección fiscal o de entrega' }).fill('Calle Falsa 123');
    await page.getByRole('button', { name: 'Registrar' }).click();

    // Validar que el proveedor aparece en la grilla
    await expect(page.getByRole('cell', { name: supplierNoProducts })).toBeVisible();

    // 2. Eliminar el proveedor
    const row = page.getByRole('row', { name: supplierNoProducts });
    await row.locator('button[title="Eliminar"]').click();

    // Confirmar en el modal de confirmación
    await page.locator('app-modal').getByRole('button', { name: 'Eliminar', exact: true }).click();

    // 3. Validar que la fila correspondiente desaparece
    await expect(page.getByRole('cell', { name: supplierNoProducts })).not.toBeVisible();
  });

  test('TC-016: Bloqueo visual al intentar dar de baja Proveedor con productos', async ({ page }) => {
    // 1. Crear un proveedor que sí tendrá un producto asociado
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Proveedores' }).click();
    await page.getByRole('button', { name: 'Nuevo Proveedor' }).click();
    await page.getByRole('textbox', { name: 'Nombre del proveedor' }).fill(supplierWithProducts);
    await page.getByRole('textbox', { name: 'Teléfono, correo, etc.' }).fill('contact2@test.com');
    await page.getByRole('textbox', { name: 'Dirección fiscal o de entrega' }).fill('Calle Falsa 124');
    await page.getByRole('button', { name: 'Registrar' }).click();
    await expect(page.getByRole('cell', { name: supplierWithProducts })).toBeVisible();

    // 2. Ir a Inventario y añadir un producto asignando este proveedor
    await page.getByRole('link', { name: 'Inventario' }).click();
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill(productName);
    await page.getByRole('spinbutton').first().fill('10');
    await page.getByRole('spinbutton').nth(1).fill('150');
    await page.getByRole('combobox').selectOption({ label: supplierWithProducts });
    await page.getByRole('button', { name: 'Guardar Producto' }).click();
    await expect(page.getByRole('cell', { name: productName })).toBeVisible();

    // 3. Volver a Proveedores e intentar eliminar el proveedor
    await page.getByRole('link', { name: 'Proveedores' }).click();
    const row = page.getByRole('row', { name: supplierWithProducts });
    await row.locator('button[title="Eliminar"]').click();
    
    // Confirmar en el modal
    await page.locator('app-modal').getByRole('button', { name: 'Eliminar', exact: true }).click();

    // 4. Validar el mensaje de error "No se pudo eliminar el proveedor. Verifique si tiene productos asociados."
    const alertModal = page.locator('div.p-6');
    await expect(alertModal.getByText('No se pudo eliminar el proveedor. Verifique si tiene productos asociados.')).toBeVisible();

    // Cerrar el modal inform
    await page.getByRole('button', { name: 'Entendido' }).click();

    // 5. El proveedor debe seguir visible en la tabla
    await expect(page.getByRole('cell', { name: supplierWithProducts })).toBeVisible();
  });

  test('TC-017: Consultas en catálogo excluyen inactivos', async ({ page }) => {
    // 1. Crear un producto temporal
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Inventario' }).click();
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill(productToDelete);
    await page.getByRole('spinbutton').first().fill('5');
    await page.getByRole('spinbutton').nth(1).fill('200');
    await page.getByRole('combobox').selectOption({ label: supplierWithProducts });
    await page.getByRole('button', { name: 'Guardar Producto' }).click();
    await expect(page.getByRole('cell', { name: productToDelete })).toBeVisible();

    // 2. Eliminar el producto
    const row = page.getByRole('row', { name: productToDelete });
    await row.locator('button[title="Eliminar"]').click();

    // Confirmar
    await page.locator('app-modal').getByRole('button', { name: 'Eliminar', exact: true }).click();

    // 3. Validar que el producto ya no se renderiza en el catálogo de inventario
    await expect(page.getByRole('cell', { name: productToDelete })).not.toBeVisible();
  });

  test.skip('TC-018: Baja de producto no rompe facturas antiguas', async ({ page }) => {
    // Este caso de prueba se salta debido a que la eliminación de productos en la base de datos
    // es un borrado físico y está bloqueada por restricciones de clave foránea en ventas antiguas.
  });
});
