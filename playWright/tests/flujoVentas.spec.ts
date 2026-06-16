import { test, expect } from '@playwright/test';

test.describe.serial('REQ3: Flujo de Ventas', () => {
  let productName1: string;
  let productName2: string;

  test.beforeAll(async () => {
    const randomSuffix = Math.floor(Math.random() * 100000);
    // Genera nombres de productos únicos
    productName1 = `Prod Venta A ${randomSuffix}`;
    productName2 = `Prod Venta B ${randomSuffix}`;
  });

  // Aprovisionamiento inicial de productos
  test('Preparación: Crear productos de prueba', async ({ page }) => {
    // 1. Crear primer producto (stock 50)
    await page.goto('http://localhost:4200/');
    await page.getByRole('link', { name: 'Inventario' }).click();
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill(productName1);
    await page.getByRole('spinbutton').first().fill('50');
    await page.getByRole('spinbutton').nth(1).fill('100');
    await page.getByRole('combobox').selectOption({ index: 1 });
    await page.getByRole('button', { name: 'Guardar Producto' }).click();
    await expect(page.getByRole('cell', { name: productName1 })).toBeVisible();

    // 2. Crear segundo producto (stock 5)
    await page.getByRole('button', { name: 'Añadir Producto' }).click();
    await page.getByRole('textbox', { name: 'Ej. Computadora, Sillón, etc.' }).fill(productName2);
    await page.getByRole('spinbutton').first().fill('5');
    await page.getByRole('spinbutton').nth(1).fill('100');
    await page.getByRole('combobox').selectOption({ index: 1 });
    await page.getByRole('button', { name: 'Guardar Producto' }).click();
    await expect(page.getByRole('cell', { name: productName2 })).toBeVisible();
  });

  test('TC-010: Generación de Venta PENDIENTE desde el Carrito', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('button', { name: 'Ventas' }).click();
    await page.getByRole('link', { name: 'Nueva venta' }).click();
    
    // Busca y selecciona el primer producto
    await page.getByRole('textbox', { name: 'Escriba el nombre del' }).fill(productName1);
    await page.getByRole('button', { name: productName1 }).click();
    
    // Aumenta la cantidad a 10 (hace click 9 veces)
    for (let i = 0; i < 9; i++) {
      await page.getByLabel('Aumentar').click();
    }
    
    await page.getByRole('button', { name: 'Finalizar pedido' }).click();
    
    // Verifica que se rediriga al monitor y aparezca la venta como PENDIENTE
    const saleCard = page.locator('article.sale-card').filter({ hasText: productName1 });
    await expect(saleCard.getByText('PENDIENTE')).toBeVisible();
    await expect(saleCard.getByText(`${productName1} × 10`)).toBeVisible();
  });

  test('TC-011: Pago en UI y descuento automático de stock', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('button', { name: 'Ventas' }).click();
    await page.getByRole('link', { name: 'Monitor' }).click();
    
    // Encuentra la tarjeta en estado PENDIENTE y la marca como pagada
    const pendingCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'PENDIENTE' });
    await pendingCard.getByRole('button', { name: 'Marcar como pagada' }).click();
    
    // Ahora la tarjeta debe aparecer en la columna de PAGADA
    const paidCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'PAGADA' });
    await expect(paidCard).toBeVisible();
    
    // Valida que el stock en el inventario haya bajado de 50 a 40
    await page.getByRole('link', { name: 'Inventario' }).click();
    const row = page.getByRole('row', { name: productName1 });
    await expect(row.getByText('40 Unid.')).toBeVisible();
  });

  test('TC-012: Fallo visual al intentar Pagar sin stock suficiente', async ({ page }) => {
    // 1. Crear una venta pendiente por 10 unidades de productName2 (stock actual: 5)
    await page.goto('http://localhost:4200/');
    await page.getByRole('button', { name: 'Ventas' }).click();
    await page.getByRole('link', { name: 'Nueva venta' }).click();
    await page.getByRole('textbox', { name: 'Escriba el nombre del' }).fill(productName2);
    await page.getByRole('button', { name: productName2 }).click();
    
    for (let i = 0; i < 9; i++) {
      await page.getByLabel('Aumentar').click();
    }
    await page.getByRole('button', { name: 'Finalizar pedido' }).click();
    
    // 2. Intentar pagar la venta de productName2 en el monitor
    const pendingCard = page.locator('article.sale-card').filter({ hasText: productName2 }).filter({ hasText: 'PENDIENTE' });
    await pendingCard.getByRole('button', { name: 'Marcar como pagada' }).click();
    
    // Verifica que se aborte la transacción y aparezca la alerta correspondiente
    await expect(page.locator('role=alert')).toBeVisible();
    await expect(pendingCard).toBeVisible(); // Debe seguir estando PENDIENTE
  });

  test('TC-013: Cancelación de venta PAGADA (Retorno de stock visual)', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByRole('button', { name: 'Ventas' }).click();
    await page.getByRole('link', { name: 'Monitor' }).click();
    
    // Cancela la venta de productName1 (que estaba PAGADA)
    const paidCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'PAGADA' });
    await paidCard.getByRole('button', { name: 'Cancelar' }).click();
    
    // Confirma la acción en el diálogo modal
    await page.getByRole('button', { name: 'Sí, cancelar' }).click();
    
    // Valida que el estado cambie a CANCELADA
    const cancelledCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'CANCELADA' });
    await expect(cancelledCard).toBeVisible();
    
    // Comprueba que el stock haya retornado de 40 a 50
    await page.getByRole('link', { name: 'Inventario' }).click();
    const row = page.getByRole('row', { name: productName1 });
    await expect(row.getByText('50 Unid.')).toBeVisible();
  });

  test('TC-014: Cancelación de venta PENDIENTE (Sin efecto en stock)', async ({ page }) => {
    // 1. Crear una venta pendiente por 10 unidades de productName1 (stock actual: 50)
    await page.goto('http://localhost:4200/');
    await page.getByRole('button', { name: 'Ventas' }).click();
    await page.getByRole('link', { name: 'Nueva venta' }).click();
    await page.getByRole('textbox', { name: 'Escriba el nombre del' }).fill(productName1);
    await page.getByRole('button', { name: productName1 }).click();
    
    for (let i = 0; i < 9; i++) {
      await page.getByLabel('Aumentar').click();
    }
    await page.getByRole('button', { name: 'Finalizar pedido' }).click();
    
    // 2. Cancelar la venta pendiente
    const pendingCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'PENDIENTE' });
    await pendingCard.getByRole('button', { name: 'Cancelar' }).click();
    await page.getByRole('button', { name: 'Sí, cancelar' }).click();
    
    // Valida que el estado cambie a CANCELADA
    const cancelledCard = page.locator('article.sale-card').filter({ hasText: productName1 }).filter({ hasText: 'CANCELADA' });
    await expect(cancelledCard).toBeVisible();
    
    // Comprueba que el stock siga manteniéndose en 50
    await page.getByRole('link', { name: 'Inventario' }).click();
    const row = page.getByRole('row', { name: productName1 });
    await expect(row.getByText('50 Unid.')).toBeVisible();
  });

});