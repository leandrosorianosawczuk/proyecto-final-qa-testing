const { test, expect } = require("@playwright/test");

test.describe.configure({ mode: "serial" });

test("UI-1 carga la pantalla y presenta habitaciones disponibles", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Servicios operativos")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Habitaciones disponibles" })).toBeVisible();
  await expect(page.getByText("R101 · Suite · Capacidad 2")).toBeVisible();
  await expect(page.getByText("R102 · Doble · Capacidad 2")).toBeVisible();
});

test("UI-2 habitacion no disponible no puede seleccionarse", async ({ page }) => {
  await page.goto("/");
  const unavailableRoom = page.getByRole("article").filter({
    hasText: "R103 · Familiar · Capacidad 4"
  });
  await expect(unavailableRoom).toBeVisible();
  await expect(unavailableRoom.getByText("No disponible")).toBeVisible();
  await expect(page.locator("#roomId option[value='R103']")).toHaveCount(0);
});

test("UI-3 completa una reserva valida y recibe confirmacion", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Nombre del huésped").fill("Usuario Sintetico");
  await page.getByLabel("Habitación").selectOption("R101");
  await page.getByLabel("Noches").fill("2");
  await page.getByRole("button", { name: "Confirmar reserva" }).click();
  await expect(page.locator("#message")).toContainText("Reserva ");
  await expect(page.locator("#message")).toContainText("confirmada correctamente");
});
// Comment
test("UI-4 solicitud incompleta muestra validacion comprensible", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Nombre del huésped").fill("");
  await page.getByRole("button", { name: "Confirmar reserva" }).click();
  const valueMissing = await page.getByLabel("Nombre del huésped").evaluate(input => input.validity.valueMissing);
  expect(valueMissing).toBe(true);
  await expect(page.locator("#roomId")).toBeVisible();
});

test("UI-5 reserva confirmada actualiza disponibilidad y listado", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Nombre del huésped").fill("Reserva Final");
  await page.getByLabel("Habitación").selectOption("R102");
  await page.getByLabel("Noches").fill("1");
  await page.getByRole("button", { name: "Confirmar reserva" }).click();
  await expect(page.locator("#message")).toContainText("confirmada correctamente");
  await expect(page.locator("#roomId option[value='R102']")).toHaveCount(0);
  await expect(page.locator("#booking-list")).toContainText("Reserva Final");
  await expect(page.locator("#booking-list")).toContainText("R102");
  await expect(page.locator("#booking-list")).toContainText("CONFIRMED");
});
