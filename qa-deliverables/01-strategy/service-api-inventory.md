# Inventario compartido de servicios y APIs

## Inventory API
- Base local: `http://localhost:4001`
- Consumidor: Booking API
- `GET /rooms/:id/availability`: 200 `{roomId, available, checkedAt}`; 404 `{error:{code,message}}` con `ROOM_NOT_FOUND`.
- `POST /rooms/:id/reserve`: 200 `{roomId, reserved, status}`; 404 `ROOM_NOT_FOUND`; 409 `{error:{code,message}}` con `ROOM_UNAVAILABLE`.

## Booking API
- Base local: `http://localhost:4002`
- Consumidor: Gateway/UI
- `GET /bookings`: 200 `{data:[...]}`.
- `POST /bookings`: request `{customerName:string, roomId:string, nights:integer 1..30}`.
- 201 `{data:{id, customerName, roomId, nights, status, createdAt}}`.
- 400 `VALIDATION_ERROR`; 404 propagado desde Inventory; 409 `ROOM_UNAVAILABLE`; 503 `INVENTORY_SERVICE_UNAVAILABLE`.

## Gateway/UI
- Base local: `http://localhost:3000`
- Rutas proxy:
- `GET /api/inventory/rooms`
- `GET /api/inventory/rooms/:id`
- `GET /api/inventory/rooms/:id/availability`
- `POST /api/inventory/rooms/:id/reserve`
- `GET /api/bookings/bookings`
- `POST /api/bookings/bookings`
- `GET /api/health`

No hay autenticacion. El estado es memoria y no persistente. Las operaciones de reserva tienen efecto lateral y no usan idempotency key.
