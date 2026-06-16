import { test } from '@playwright/test';

test.describe.serial('REQ5: Filtros y Paginación', () => {

  test.skip('TC-019: Verificación visual de paginación de productos', async ({ page }) => {
    // Este caso de prueba se salta ya que la grilla de productos en el frontend
    // no tiene implementados controles de paginación ni límites de elementos por página.
  });

  test.skip('TC-020: Navegación a otra página de resultados', async ({ page }) => {
    // Este caso de prueba se salta por la misma razón que el TC-019 (la paginación de productos
    // no está desarrollada en el frontend ni soportada en el backend).
  });

  test.skip('TC-021: Filtrar ventas usando el Selector de Fechas', async ({ page }) => {
    // Este caso de prueba se salta ya que el monitor de ventas (sale-board)
    // no cuenta con filtros de fechas ni selector temporal de búsqueda en la interfaz.
  });

  test.skip('TC-022: Manejo de vista vacía al filtrar sin coincidencias', async ({ page }) => {
    // Este caso de prueba se salta ya que no existe un filtro de fecha ni de búsqueda en el listado
    // de ventas para evaluar el estado vacío al filtrar.
  });

});
