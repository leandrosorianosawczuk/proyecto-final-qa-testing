# Plan de pruebas de integracion

Las pruebas arrancan procesos reales Inventory y Booking en puertos aislados y realizan HTTP entre ambos. No mockean el servicio bajo prueba.

| ID | Requisito | Setup | Resultado esperado | Ejecucion |
|---|---|---|---|---|
| INT-1 | REQ-INT-01 | Inventory 4101; Booking 4201 | R101 201, CONFIRMED y inventario false | PASS |
| INT-2 | REQ-INT-01 | R103 inicial no disponible | 409 ROOM_UNAVAILABLE; sin reserva | PASS |
| INT-3 | REQ-INT-01 | R999 inexistente | 404 ROOM_NOT_FOUND | PASS |
| INT-4 | REQ-INT-01 | Booking con Inventory 4199; payload invalido | 400 VALIDATION_ERROR, sin dependencia | PASS |
| INT-5 | REQ-INT-01 | Booking con Inventory 4199; payload valido | 503; sin reserva confirmada | PASS |
| INT-6 | REQ-INT-01 adicional | Dos intentos sobre R102 | Uno 201 y uno 409; una reserva | PASS |

Comando: `npm run test:integration`.
