# Analisis del enunciado y baseline del repositorio

## Resumen
Reserva360 es una aplicacion academica distribuida compuesta por Gateway/UI, Booking API e Inventory API. El proyecto exige estrategia de pruebas, integracion real, contratos, UI E2E, rendimiento k6, CI/CD y trazabilidad.

## Requisitos y criterios exactos
- **REQ-STRAT-01:** Test Strategy con alcance, fuera de alcance, riesgos >=5, enfoque por nivel, herramientas, ambientes/datos/aislamiento, criterios de entrada/salida y Quality Gates.
- **REQ-INT-01:** minimo 5 pruebas de integracion Booking/Inventory: reserva exitosa, no disponible, inexistente, datos invalidos sin llamada innecesaria al inventario, fallo de Inventory sin reserva confirmada.
- **REQ-CON-01:** minimo 5 verificaciones de contrato: disponibilidad 200, inexistente 404/error, no disponible/conflicto 409, reserva exitosa 200 y error del proveedor.
- **REQ-UI-01:** minimo 5 escenarios UI: carga, no disponible no seleccionable, reserva valida, validacion comprensible, reserva visible y habitacion retirada.
- **REQ-PERF-01:** minimo 4 escenarios k6 diferenciados (smoke, load, stress, spike o soak), umbrales, metricas y analisis.
- **REQ-CI-01:** workflow en PR/main con Node 20, install reproducible, build/validacion, integracion, contrato, UI, smoke k6, artifacts y bloqueo.
- **REQ-DOC-01:** README, presentacion o demostracion tecnica, trazabilidad y evidencias reproducibles.

## Inventario real de servicios
| Servicio | Responsabilidad | Puerto | Evidencia |
|---|---|---:|---|
| Frontend/Gateway | UI estatica y proxy | 3000 | `src/gateway.js`, `public/*` |
| Inventory API | Habitaciones/disponibilidad/reserva | 4001 | `src/inventory.js` |
| Booking API | Validacion y registro; consume Inventory | 4002 | `src/booking.js` |

## Hechos conocidos
- Datos iniciales: R101 disponible, R102 disponible, R103 no disponible.
- Estado en memoria; reiniciar servicios restablece datos.
- La startup conjunta es `npm start`, mediante `src/dev.js`.
- El repositorio no tenia tests automatizados ni workflow antes de este trabajo.
- Node >=20 esta declarado en `package.json`.

## Supuestos
- Las pruebas locales usan localhost y datos sinteticos.
- No hay ambiente productivo ni credenciales; no se ejecutara despliegue.
- Los umbrales k6 siguen los objetivos academicos del enunciado y no representan capacidad productiva.

## OPEN QUESTIONS
- No se adjunta una estrategia de repositorio GitHub ni variables de entorno adicionales: el pipeline se limitara a ejecutores locales del laboratorio.
- No existe observabilidad distribuida: k6 medira metricas HTTP/checks propias.
