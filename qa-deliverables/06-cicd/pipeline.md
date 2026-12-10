# Pipeline CI/CD

## Ejecucion
El workflow `.github/workflows/ci.yml` corre en PR hacia `main` y push a `main`. Se mantiene como un unico job (`quality-gates`) y agrupa sus steps por etapa en sus nombres: Setup, Integration, Contract, UI, Smoke, Results y Post Setup.

Esta estructura es intencional: los jobs de GitHub Actions tienen runners aislados. Un servidor iniciado por un job Setup no estaria disponible en jobs de prueba posteriores, y Post Setup no podria detener procesos de otros runners. Mantener todo en un job conserva el servidor compartido; checkout y setup-node ejecutan sus propias acciones post-job automaticamente.

1. Checkout.
2. Node 20 y `npm ci`.
3. Chromium Playwright.
4. Inicio de los tres procesos locales y readiness check.
5. Integracion.
6. Contratos.
7. UI.
8. Smoke k6 via contenedor local.
9. Artifact de reportes/evidencias.

En GitHub Actions el workflow ya inicia Reserva360, por lo que Playwright reutiliza ese servidor (`CI=true`). Fuera de CI, Playwright inicia y detiene su propia instancia.

## Quality Gates
Cualquier fallo de integracion, contrato, UI o threshold smoke detiene el workflow. No hay despliegue automatico; el pipeline solo lee contenido y publica artifacts.

## Variables y secretos
No requiere secretos ni variables. No se usa credencial ni despliegue.
