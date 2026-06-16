import { test, expect } from '@playwright/test';

test.describe.serial('REQ1: Gestión de Stock', () => {
    let productName: string;

    test.beforeAll(() => {
        // Genera un nombre de producto único por ejecución del worker (para evitar colisiones de base de datos)
        productName = `Prod A ${Math.floor(Math.random() * 100000)}`;
    });

    test('TC-001: Alta exitosa de producto con stock válido', async ({ page }) => {
        await page.goto('http://localhost:4200/');
        await page.getByRole('link', { name: 'Inventario' }).click();
        await page.getByRole('button', { name: 'Añadir Producto' }).click();
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).click();
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill(productName);
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).press('Tab');
        await page.getByRole('spinbutton').first().fill('10');
        await page.getByRole('spinbutton').first().press('Tab');
        await page.getByRole('spinbutton').nth(1).fill('1000');
        await page.getByRole('spinbutton').nth(1).press('Tab');
        await page.getByRole('combobox').selectOption('1');
        await page.getByRole('button', { name: 'Guardar Producto' }).click();
        await expect(page.getByRole('cell', { name: productName })).toBeVisible();
        await expect(page.getByRole('row', { name: productName }).getByRole('cell').first()).toContainText('#');
    });

    test('TC-002: Rechazo de creación de producto con stock negativo', async ({ page }) => {
        await page.goto('http://localhost:4200/');
        await page.getByRole('link', { name: 'Inventario' }).click();
        await page.getByRole('button', { name: 'Añadir Producto' }).click();
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).click();
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill('Prod B');
        await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).press('Tab');
        await page.getByRole('spinbutton').first().fill('-5');
        await page.getByRole('spinbutton').first().press('Tab');
        await page.getByRole('spinbutton').nth(1).fill('100');
        await page.getByRole('spinbutton').nth(1).press('Tab');
        await page.getByRole('combobox').selectOption('1');
        await page.getByRole('button', { name: 'Guardar Producto' }).click();
        await expect(page.getByText('El stock no puede ser negativo.')).toBeVisible();
    });

    test('TC-003: Consulta visual de stock actual', async ({ page }) => {
        await page.goto('http://localhost:4200/');
        await page.getByRole('link', { name: 'Inventario' }).click();
        const row = page.getByRole('row', { name: productName });
        await expect(row.getByText('10 Unid.')).toBeVisible();
    });

    test('TC-004: Actualización manual exitosa de stock', async ({ page }) => {
        await page.goto('http://localhost:4200/');
        await page.getByRole('link', { name: 'Inventario' }).click();
        const row = page.getByRole('row', { name: productName });
        await row.getByRole('link', { name: 'Editar' }).click();
        await page.getByRole('spinbutton').first().click();
        await page.getByRole('spinbutton').first().fill('15');
        await page.getByRole('button', { name: 'Guardar Producto' }).click();
        const updatedRow = page.getByRole('row', { name: productName });
        await expect(updatedRow.getByText('15 Unid.')).toBeVisible();
    });

    test('TC-005: Rechazo de actualización manual visual con stock negativo', async ({ page }) => {
        await page.goto('http://localhost:4200/');
        await page.getByRole('link', { name: 'Inventario' }).click();
        const row = page.getByRole('row', { name: productName });
        await row.getByRole('link', { name: 'Editar' }).click();
        await page.getByRole('spinbutton').first().click();
        await page.getByRole('spinbutton').first().fill('-2');
        await page.getByRole('button', { name: 'Guardar Producto' }).click();
        await expect(page.getByText('El stock no puede ser negativo.')).toBeVisible();
    });

});
