const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");
const Ajv = require("ajv");

const root = path.resolve(__dirname, "../..");
const inventoryUrl = "http://localhost:4104";
let inventory;
const ajv = new Ajv({ allErrors: true });

const schemas = {
  availability: {
    type: "object", required: ["roomId", "available", "checkedAt"], additionalProperties: true,
    properties: {
      roomId: { type: "string" },
      available: { type: "boolean" },
      checkedAt: { type: "string", minLength: 1 }
    }
  },
  error: {
    type: "object", required: ["error"], additionalProperties: true,
    properties: {
      error: {
        type: "object", required: ["code", "message"], additionalProperties: true,
        properties: { code: { type: "string" }, message: { type: "string" } }
      }
    }
  },
  reservation: {
    type: "object", required: ["roomId", "reserved", "status"], additionalProperties: true,
    properties: {
      roomId: { type: "string" },
      reserved: { const: true },
      status: { type: "string" }
    }
  }
};

function validate(schema, body) {
  const validateSchema = ajv.compile(schema);
  assert.equal(validateSchema(body), true, JSON.stringify(validateSchema.errors));
}

async function waitFor(url) {
  for (let attempt = 0; attempt < 40; attempt++) {
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error(`Inventory not ready: ${url}`);
}

test.before(async () => {
  inventory = spawn(process.execPath, [path.join(root, "src", "inventory.js")], {
    env: { ...process.env, INVENTORY_PORT: "4104" },
    stdio: "ignore"
  });
  await waitFor(`${inventoryUrl}/health`);
});

test.after(() => inventory.kill("SIGTERM"));

test("CON-1 GET availability 200", async () => {
  const response = await fetch(`${inventoryUrl}/rooms/R101/availability`);
  const body = await response.json();
  assert.equal(response.status, 200);
  validate(schemas.availability, body);
});

test("CON-2 inexistente 404 con estructura de error", async () => {
  const response = await fetch(`${inventoryUrl}/rooms/R999/availability`);
  const body = await response.json();
  assert.equal(response.status, 404);
  assert.equal(body.error.code, "ROOM_NOT_FOUND");
  validate(schemas.error, body);
});

test("CON-3 reserva no disponible 409", async () => {
  const response = await fetch(`${inventoryUrl}/rooms/R103/reserve`, { method: "POST" });
  const body = await response.json();
  assert.equal(response.status, 409);
  assert.equal(body.error.code, "ROOM_UNAVAILABLE");
  validate(schemas.error, body);
});

test("CON-4 reserva disponible POST 200", async () => {
  const response = await fetch(`${inventoryUrl}/rooms/R102/reserve`, { method: "POST" });
  const body = await response.json();
  assert.equal(response.status, 200);
  validate(schemas.reservation, body);
});

test("CON-5 estructura estable del error del proveedor", async () => {
  const response = await fetch(`${inventoryUrl}/rooms/R404/reserve`, { method: "POST" });
  const body = await response.json();
  assert.equal(response.status, 404);
  assert.equal(body.error.code, "ROOM_NOT_FOUND");
  validate(schemas.error, body);
});
