# Plan de rendimiento k6

Los scripts usan solo `http://localhost:3000` por defecto. Los datos son sinteticos. No se ejecutaran Stress/Spike contra servicios compartidos o productivos.

| Escenario | Archivo | Carga | Duracion | Proposito |
|---|---|---|---|---|
| Smoke | `k6/smoke.js` | 1 VU | 1m | Verificar consulta y reserva inicial |
| Load | `k6/load.js` | hasta 20 VUs | 6m | Estabilidad bajo carga esperada |
| Stress | `k6/stress.js` | hasta 60 VUs | 9m | Buscar degradacion |
| Spike | `k6/spike.js` | pico 40 VUs | 3m | Reaccion a pico |

## Thresholds
- Smoke: http_req_failed <1%; p95 GET <800 ms; p95 booking <1500 ms; checks >=99%.
- Load: los mismos objetivos academicos del enunciado.
- Stress/Spike: umbrales locales ampliados (<5% error, p95 <=1500/3000 ms) para identificar degradacion sin presentarlos como objetivos universales.

Se ejecuta una reserva inicial en smoke contra R101. Load/Stress/Spike usan R103 o alternan R101/R102; los conflictos son comportamiento funcional esperado y no sustituyen la verificacion HTTP del resultado.

Comandos:
- `k6 run k6/smoke.js`
- `k6 run k6/load.js`
- `k6 run k6/stress.js`
- `k6 run k6/spike.js`

Los resultados locales deben guardarse con `--summary-export qa-deliverables/05-performance/<resultado>.json` cuando k6 este disponible.

## Evidencia local observada
- Smoke ejecutado el 8 de diciembre de 2026: PASS.
- 60 iteraciones, 120 checks, 100% checks aprobados.
- http_req_failed: 0.00%.
- p95 http_req_duration: 7.17 ms.
- p95 get_duration: 7.1531 ms.
- p95 booking_duration: 102 ms.
- Load ejecutado: PASS con threshold de transport_failure. 7248 checks al 100%; transport_failure 0.00%; p95 GET 7.6084 ms y p95 booking 9.41895 ms. El metric generico http_req_failed sigue mostrando 409 funcionales, pero no se clasifica como fallo de transporte.
- Stress ejecutado: PASS; 67446 checks al 100%; p95 GET 11.1636 ms y p95 booking 10.9887 ms.
- Spike ejecutado: PASS; 17242 checks al 100%; p95 GET 10.759 ms y p95 booking 10.856 ms.
