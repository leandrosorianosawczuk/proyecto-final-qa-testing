# Matriz de recorridos UI

| ID | Requisito | Flujo | Evidencia Playwright |
|---|---|---|---|
| UI-1 | REQ-UI-01 | Carga inicial y habitaciones | Heading, R101/R102 visibles |
| UI-2 | REQ-UI-01 | R103 no disponible | Tarjeta visible y no incluida en select |
| UI-3 | REQ-UI-01 | Reserva valida | Confirmacion visible |
| UI-4 | REQ-UI-01 | Solicitud incompleta | Validacion HTML y formulario |
| UI-5 | REQ-UI-01 | Actualizacion posterior | Habitacion retirada y reserva visible |

Comando: `npm run test:ui`. El modo serial evita que mutaciones de inventario hagan dependientes los casos.
