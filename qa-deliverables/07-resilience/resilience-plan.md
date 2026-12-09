# Matriz de resiliencia acotada

Todas las simulaciones son locales y obligan a reiniciar los procesos al terminar.

| ID | Hipotesis | Inyeccion | Resultado esperado | Señal | Limite/rollback |
|---|---|---|---|---|---|
| RES-1 | Booking controla dependencia caida | Inventory apuntado a puerto 4199 | 503 INVENTORY_SERVICE_UNAVAILABLE; sin reserva | `/bookings` no cambia | Puerto local; detener proceso de prueba |
| RES-2 | Payload invalido no llega a Inventory | URL no disponible + payload invalido | 400 VALIDATION_ERROR | 400 inmediato | Proceso aislado en puerto 4202 |
| RES-3 | Recuperacion reinicia estado | Reiniciar Inventory/Booking | `/health` UP y R101 disponible | Health y availability | Solo servicios locales |

La aplicacion no implementa timeout, retry, backoff, circuit breaker ni bulkhead. Estas no se infieren ni se representan como implementadas.
