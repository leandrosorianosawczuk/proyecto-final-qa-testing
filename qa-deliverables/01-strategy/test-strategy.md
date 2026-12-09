# Test Strategy Reserva360

## 1. Objetivo y contexto
Verificar la calidad funcional y tecnica de Reserva360 mediante integracion real Booking-Inventory, compatibilidad de contratos, recorridos UI, carga local y automatizacion CI/CD. La evidencia debe ser reproducible con datos sinteticos y reinicio de procesos.

## 2. Arquitectura y alcance
- **En alcance:** puertos 3000, 4001 y 4002; consulta/listado de habitaciones; disponibilidad; reserva; validacion; propagacion de errores; UI; pipeline; k6.
- **Fuera de alcance:** autenticacion, persistencia real, seguridad/perimetro, despliegue productivo, transacciones distribuidas reales y pruebas destructivas externas.
- El flujo critico es UI/Gateway -> Booking API -> Inventory API -> confirmacion -> listado UI.

## 3. Riesgos priorizados
| ID | Riesgo/fallo | Probabilidad | Impacto | Prioridad | Mitigacion/verificacion |
|---|---|---|---|---|---|
| R1 | Doble reserva o inventario inconsistente | Alta | Critico | P1 | Integracion de concurrencia; reinicio de memoria |
| R2 | Propagacion incorrecta de 404/409/503 | Alta | Alto | P1 | Integracion y 5 contratos |
| R3 | Validacion de Booking permite datos invalidos | Media | Alto | P1 | Caso de validacion sin llamada a Inventory |
| R4 | UI selecciona una habitacion no disponible | Media | Alto | P1 | Playwright sobre opciones y tarjetas |
| R5 | API o UI se degradan bajo carga | Media | Alto | P1 | Smoke/load/stress/spike con thresholds |
| R6 | Pipeline acepta suites o scripts erroneos | Media | Alto | P1 | Gates obligatorios y artifacts |
| R7 | Reinicio/estado compartido produce pruebas dependientes | Alta | Medio | P2 | Aislamiento por reinicio y datos sinteticos |
| R8 | Contratos solo prueban JSON generico | Media | Alto | P1 | JSON Schema con campos, metodos, rutas y status |

## 4. Enfoque por nivel
- **Integracion:** comportamiento real Booking-Inventory, estados y side effects.
- **Contrato:** estructura/metodo/ruta/status compatibles mediante JSON Schema/Ajv; independiente de integracion.
- **UI/E2E:** recorrido visible y navegacion Gateway.
- **Rendimiento:** k6 local; carga academica, no garantia productiva.
- **Resiliencia:** disponibilidad y recuperacion acotada ante Inventory detenido.
- **CI/CD:** gates reproducibles en PR y main.

## 5. Herramientas
- Node.js 20 y npm/`npm ci`: scripts y procesos existentes.
- Node test runner + `fetch`: integracion sin framework externo.
- Ajv: JSON Schema para contratos.
- Playwright: browser E2E mantenible.
- k6: carga y thresholds.
- GitHub Actions: automatizacion.

## 6. Datos, ambiente y aislamiento
R101/R102 disponibles y R103 no disponible al iniciar. Los tests crean nombres sinteticos. Las suites reinician los procesos antes de modificar disponibilidad. Las pruebas no usan datos personales ni endpoints compartidos.

## 7. Criterios
- **Entrada:** Node 20, npm dependencies instaladas, puertos 3000/4001/4002 libres, servicios iniciables.
- **Salida:** 5 integraciones, 5 contratos, 5 UI, 4 k6, pipeline presente y artifacts configurados.
- **Suspension:** fallo de startup, puerto ocupado, dependencia no disponible o salida fuera del entorno local.
- **Reanudacion:** reinicio limpio y rerun de la suite desde estado inicial.

## 8. Quality Gates
- Integracion: 5/5 aprobadas.
- Contrato: 5/5 aprobadas.
- UI: 5/5 aprobadas.
- Smoke k6: http_req_failed <1%, p95 GET <800 ms, p95 reserva <1500 ms y checks >=99%.
- CI bloquea merge si una suite obligatoria falla.

## 9. Metricas
Cobertura por requisito/riesgo, pass rate por suite, percentiles k6, tasa de error HTTP, checks y cuellos de botella observados. No se medira coverage productivo inexistente.

## 10. Cobertura
Ver `00-intake/traceability-matrix.md` y los documentos de cada capa.
