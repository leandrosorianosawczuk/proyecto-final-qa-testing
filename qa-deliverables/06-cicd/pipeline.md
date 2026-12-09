# Pipeline CI/CD

## Ejecucion
El workflow `.github/workflows/ci.yml` corre en PR hacia `main` y push a `main`.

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
