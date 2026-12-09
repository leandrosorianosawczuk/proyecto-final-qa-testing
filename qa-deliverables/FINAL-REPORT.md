# FINAL REPORT - Reserva360

## 1. Resumen ejecutivo
Se implemento una linea base de aseguramiento de calidad sobre el codigo real de Reserva360. Las suites obligatorias de integracion, contratos y UI tienen ejecucion local observada. El smoke k6 pasa sus thresholds en localhost. Load, stress y spike estan implementados pero no se ejecutaron en esta entrega. El workflow GitHub Actions fue creado pero su ejecucion remota no fue observada.

## 2. Cobertura
| Requisito | Cobertura | Estado |
|---|---|---|
| REQ-STRAT-01 | Strategy, riesgos, alcance, gates | PASS |
| REQ-INT-01 | 6 pruebas reales; minimo 5 | PASS |
| REQ-CON-01 | 5 contratos JSON Schema; minimo 5 | PASS |
| REQ-UI-01 | 5 Playwright; minimo 5 | PASS |
| REQ-PERF-01 | 4 scripts; Smoke, Load, Stress y Spike ejecutados con PASS | PASS |
| REQ-CI-01 | Workflow; ejecucion remota pendiente | BLOCKED |
| REQ-DOC-01 | README, matriz, planes y esta entrega | PASS |

## 3. Artefactos
- `qa-deliverables/00-intake/`
- `qa-deliverables/01-strategy/`
- `qa-deliverables/02-integration/`
- `qa-deliverables/03-contract/`
- `qa-deliverables/04-ui-e2e/`
- `qa-deliverables/05-performance/`
- `qa-deliverables/06-cicd/`
- `qa-deliverables/07-resilience/`
- `qa-deliverables/08-demo/`
- `tests/integration/reserva360.integration.test.js`
- `tests/contracts/reserva360.contract.test.js`
- `tests/ui/reserva360.spec.js`
- `k6/smoke.js`, `k6/load.js`, `k6/stress.js`, `k6/spike.js`
- `.github/workflows/ci.yml`

## 4. Comandos ejecutados
| Comando | Resultado observado |
|---|---|
| `npm install --save-dev @playwright/test ajv` | PASS; dependencias instaladas |
| `npm run test:integration` | PASS; 6/6 |
| `npm run test:contract` | PASS; 5/5 |
| `npx playwright install chromium` | PASS |
| `npm run test:ui` | PASS; 5/5 |
| `k6 run k6/smoke.js --summary-export ...` | PASS; 0.00% failure, p95 GET 7.1531 ms, p95 booking 102 ms |
| Workflow GitHub Actions | NOT RUN; remoto no observado |
| `k6 run k6/load.js` | PASS; 7248 checks, transport_failure 0.00%, p95 GET 7.6084 ms, p95 booking 9.41895 ms |
| `k6 run k6/stress.js` | PASS; 67446 checks, p95 GET 11.1636 ms, p95 booking 10.9887 ms |
| `k6 run k6/spike.js` | PASS; 17242 checks, p95 GET 10.759 ms, p95 booking 10.856 ms |

## 5. Defectos, riesgos y preguntas
- El primer smoke fallo porque el script reservaba R101 en cada iteracion; se corrigio para reservar una sola vez y luego consultar disponibilidad. Resultado corregido PASS.
- Load distingue fallos de transporte de respuestas 409 funcionales. Smoke, Load, Stress y Spike aprobaron sus thresholds locales.
- GitHub Actions no tiene ejecucion remota observada en esta sesion.
- OPEN QUESTION: confirmar si el docente exige Pact en lugar de JSON Schema. El enunciado permite JSON Schema.
- OPEN QUESTION: confirmar si se exigira despliegue; por seguridad no se implemento.

## 6. Reproduccion
```bash
npm ci
npx playwright install --with-deps chromium
npm start
npm run test:integration
npm run test:contract
npm run test:ui
k6 run k6/smoke.js
```

## 7. Aprobaciones humanas
- Conectar el proyecto a GitHub y crear el PR hacia main.
- Aprobar thresholds academicos.
- Aprobar o rechazar despliegue/demo.
- Crear PR hacia main para observar el workflow real.

## Checklist
- [ ] Revisar matriz de trazabilidad.
- [ ] Conectar el proyecto a GitHub y crear el PR hacia main.
- [ ] Abrir PR hacia main y adjuntar artifact del workflow.
- [ ] Presentar arquitectura, defectos y gates.
