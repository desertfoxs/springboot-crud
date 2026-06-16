import { test, expect } from '@playwright/test';

test.describe.serial('REQ2: Gestión de Proveedores', () => {
  let supplierName: string;

  test.beforeAll(() => {
    // Genera un nombre de proveedor único por ejecución para evitar colisiones
    supplierName = `Distribuidora Central ${Math.floor(Math.random() * 100000)}`;
  });

  test('TC-006: Alta exitosa de proveedor visual', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Proveedores' }).click();
    await page.getByRole('button', { name: 'Nuevo Proveedor' }).click();
    await page.getByRole('textbox', { name: 'Nombre del proveedor' }).click();
    await page.getByRole('textbox', { name: 'Nombre del proveedor' }).fill(supplierName);
    await page.getByRole('textbox', { name: 'Teléfono, correo, etc.' }).click();
    await page.getByRole('textbox', { name: 'Teléfono, correo, etc.' }).fill('Correo');
    await page.getByRole('textbox', { name: 'Teléfono, correo, etc.' }).press('Tab');
    await page.getByRole('textbox', { name: 'Dirección fiscal o de entrega' }).fill('Calle falsa 321');
    await page.getByRole('button', { name: 'Registrar' }).click();
    
    // Verifica que se muestre la alerta de éxito y aparezca en la tabla
    await expect(page.locator('.flex.items-start')).toBeVisible();
    await expect(page.getByRole('cell', { name: supplierName })).toBeVisible();
  });

  test('TC-007: Creación de producto bloqueada por falta de proveedor', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Inventario' }).click();
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    
    // Llena los campos básicos
    await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill('Prod Sin Proveedor');
    await page.getByRole('spinbutton').first().fill('5');
    await page.getByRole('spinbutton').nth(1).fill('50');
    
    await page.getByRole('button', { name: 'Guardar Producto' }).click();
    
    // Verifica que se visualice el mensaje de error de proveedor requerido
    await expect(page.getByText('Debe seleccionar un proveedor de la lista.')).toBeVisible();
  });

  test('TC-008: Verificación de opciones en dropdown de proveedores', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Inventario' }).click();
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    
    // Selecciona el proveedor recién creado en el dropdown por su nombre visible (label)
    await page.getByRole('combobox').selectOption({ label: supplierName });
    
    // Comprueba que se haya seleccionado una opción correcta y no vacía
    const selectedValue = await page.getByRole('combobox').inputValue();
    expect(selectedValue).not.toBe('');
  });

  test.skip('TC-009: Listar productos por proveedor en pantalla de Detalle', async ({ page }) => {
    // Este caso de prueba se salta ya que la funcionalidad "Ver Detalle" 
    // y "Productos Asociados" para proveedores no está implementada en el frontend.
  });

});