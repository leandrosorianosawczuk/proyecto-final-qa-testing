# Matriz de trazabilidad

| Req | Riesgo/impacto | Nivel | Propietario | Artefacto | Evidencia/criterio | Estado |
|---|---|---|---|---|---|---|
| REQ-STRAT-01 | Cobertura incompleta; alto | Estrategia | qa-test-strategy | `01-strategy/test-strategy.md` | Riesgos >=5, alcance, gates y criterios | POR IMPLEMENTAR |
| REQ-INT-01 | Reservas inconsistentes; alto | Integracion | qa-integration-testing | `tests/integration/*.test.js` | 6 casos ejecutados; 6 PASS | PASS |
| REQ-CON-01 | Incompatibilidad entre APIs; alto | Contrato | qa-contract-testing | `tests/contracts/*.test.js`, `03-contract/` | 5 contratos ejecutados; 5 PASS | PASS |
| REQ-UI-01 | Flujo usuario roto; alto | UI/E2E | qa-ui-e2e-playwright | `tests/ui/*.spec.js` | 5 recorridos ejecutados; 5 PASS | PASS |
| REQ-PERF-01 | Degradacion/capacidad desconocida; alto | Rendimiento | qa-performance-k6 | `k6/*.js`, `05-performance/` | 4 escenarios creados; smoke PASS local | PARCIAL |
| REQ-CI-01 | Entrega sin controles; alto | CI/CD | qa-cicd-pipeline | `.github/workflows/ci.yml` | Workflow creado; ejecucion remota no observada | NO OBSERVADO |
| REQ-DOC-01 | No reproducible/no explicable; medio | Documentacion | qa-deliverables-review | README y `FINAL-REPORT.md` | Comandos y evidencia exacta | EN REVISION |
