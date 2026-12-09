const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const children = [];

function startService(file, env) {
  const child = spawn(process.execPath, [path.join(root, "src", file)], {
    env: { ...process.env, ...env },
    stdio: "ignore"
  });
  children.push(child);
  return child;
}

async function waitFor(url) {
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Service not ready: ${url}`);
}

async function post(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return { status: response.status, body: await response.json() };
}

test.before(async () => {
  startService("inventory.js", { INVENTORY_PORT: "4101" });
  startService("booking.js", { BOOKING_PORT: "4201", INVENTORY_URL: "http://localhost:4101" });
  await waitFor("http://localhost:4101/health");
  await waitFor("http://localhost:4201/health");
});

test.after(() => {
  for (const child of children) child.kill("SIGTERM");
});

test("INT-1 reserva exitosa confirma R101 mediante Booking e Inventory", async () => {
  const result = await post("http://localhost:4201/bookings", {
    customerName: "Ana Sintetica",
    roomId: "R101",
    nights: 2
  });
  assert.equal(result.status, 201);
  assert.equal(result.body.data.roomId, "R101");
  assert.equal(result.body.data.status, "CONFIRMED");

  const availability = await fetch("http://localhost:4101/rooms/R101/availability");
  assert.equal(availability.status, 200);
  assert.equal((await availability.json()).available, false);
});

test("INT-2 habitacion no disponible rechaza R103 sin crear reserva", async () => {
  const before = await (await fetch("http://localhost:4201/bookings")).json();
  const result = await post("http://localhost:4201/bookings", {
    customerName: "Carlos Sintetico",
    roomId: "R103",
    nights: 1
  });
  const after = await (await fetch("http://localhost:4201/bookings")).json();
  assert.equal(result.status, 409);
  assert.equal(result.body.error.code, "ROOM_UNAVAILABLE");
  assert.equal(after.data.length, before.data.length);
});

test("INT-3 habitacion inexistente propaga ROOM_NOT_FOUND", async () => {
  const result = await post("http://localhost:4201/bookings", {
    customerName: "Luisa Sintetica",
    roomId: "R999",
    nights: 1
  });
  assert.equal(result.status, 404);
  assert.equal(result.body.error.code, "ROOM_NOT_FOUND");
});

test("INT-4 datos invalidos se rechazan sin invocar Inventory", async () => {
  startService("booking.js", { BOOKING_PORT: "4202", INVENTORY_URL: "http://localhost:4199" });
  await waitFor("http://localhost:4202/health");
  const result = await post("http://localhost:4202/bookings", {
    customerName: "",
    roomId: "R101",
    nights: 0
  });
  assert.equal(result.status, 400);
  assert.equal(result.body.error.code, "VALIDATION_ERROR");
});

test("INT-5 fallo de Inventory responde 503 sin reserva confirmada", async () => {
  startService("booking.js", { BOOKING_PORT: "4203", INVENTORY_URL: "http://localhost:4199" });
  await waitFor("http://localhost:4203/health");
  const before = await (await fetch("http://localhost:4203/bookings")).json();
  const result = await post("http://localhost:4203/bookings", {
    customerName: "Sofia Sintetica",
    roomId: "R102",
    nights: 2
  });
  const after = await (await fetch("http://localhost:4203/bookings")).json();
  assert.equal(result.status, 503);
  assert.equal(result.body.error.code, "INVENTORY_SERVICE_UNAVAILABLE");
  assert.equal(after.data.length, before.data.length);
});

test("INT-6 adicional: doble intento mantiene una sola reserva", async () => {
  const first = await post("http://localhost:4201/bookings", {
    customerName: "Doble Sintetico",
    roomId: "R102",
    nights: 1
  });
  const second = await post("http://localhost:4201/bookings", {
    customerName: "Doble Sintetico",
    roomId: "R102",
    nights: 1
  });
  const bookings = await (await fetch("http://localhost:4201/bookings")).json();
  assert.equal(first.status, 201);
  assert.equal(second.status, 409);
  assert.equal(bookings.data.filter(item => item.roomId === "R102").length, 1);
});
