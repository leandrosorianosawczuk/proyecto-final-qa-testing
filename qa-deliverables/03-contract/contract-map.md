# Mapa de contratos

El contrato usa JSON Schema mediante Ajv. Es una verificacion separada de integracion: valida metodo/ruta/status y estructura de payload contra Inventory API real.

| Contrato | Consumidor | Proveedor | Operacion | Artefacto/evidencia |
|---|---|---|---|---|
| CON-1 | Booking API | Inventory API | GET `/rooms/R101/availability`, 200 | Schema availability |
| CON-2 | Booking API | Inventory API | GET `/rooms/R999/availability`, 404 | Schema error |
| CON-3 | Booking API | Inventory API | POST `/rooms/R103/reserve`, 409 | Schema error |
| CON-4 | Booking API | Inventory API | POST `/rooms/R102/reserve`, 200 | Schema reservation |
| CON-5 | Booking API | Inventory API | POST `/rooms/R404/reserve`, 404 | Schema error |

Comando: `npm run test:contract`.
