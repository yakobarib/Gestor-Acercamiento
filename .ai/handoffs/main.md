# Handoff: Gestor de Acercamientos, arranque (2026-12-22)

Leer antes: `AGENTS.md` y `README.md`. El repositorio es **público**: aquí no van precios ni datos personales.

## Estado

- HECHO: README, AGENTS, CHANGELOG, `.gitignore`.
- HECHO: portada v0.1.0 (menú, tema claro/oscuro, ejemplo inventado en Propuestas). Probada en local: Inicio, Propuestas, cambio de tema, sin errores de consola.
- HECHO: favicon (`favicon.svg`, dos flechas que se acercan).
- HECHO: web publicada en https://yakobarib.github.io/Gestor-Acercamiento/ (responde 200 el 2026-12-22; volver a comprobar abriendo la dirección).
- SIN EMPEZAR: carga de datos, comparativa, cálculo de propuestas, ajustes y exportación.
- SIN VERIFICAR: vista móvil, diálogos de Ayuda y Ajustes, vistas Datos, Comparativa y Exportar.

## Decisiones

- Se acerca el **PVP** (lo dijo el usuario).
- Se publica desde la rama `gh-pages`, copia de `main`. Motivo: activó Pages sin necesitar sesión en GitHub. Tras cada commit: `git push origin main main:gh-pages`.
- Estilo: `css/branding.css` es copia de `Gestor Branding/dist/`; logo y pie copiados del Gestor de Rapels.
- Las reglas de subida de AGENTS.md (mediana, tope por revisión, no bajar) son **propuesta del agente, sin confirmar**.

## Bloqueos

- Falta un archivo real con marca, referencia y PVP (y coste si se quiere margen), en `datos/` (excluida de git; aún no existe).
- Falta saber si el PVP va con o sin IVA.
- Resto de dudas: «Preguntas abiertas» del README.

## Pendientes sueltos

- Añadir esta app a `brand.apps` del Gestor de Branding (es otro proyecto: pedir permiso).
- El pie de la web muestra el nombre del diseñador; se avisó al usuario y no ha dicho nada.
- Las equivalencias salen de `Gestor Referencias/Maestro Unificado/csv/cross_reference.csv` (tiene `grupo_id`, marca, referencia, litros; sin precios).

## Siguiente acción

Comprobar si existe `datos/` con un archivo. Si existe, leer sus columnas y proponer al usuario cómo cruzarlo por marca + referencia (como texto) con `cross_reference.csv`. Si no, pedirle el archivo y preguntar lo del IVA.

## Revisión de skills

- Sincronización de git: bien. Todo subido; `main` y `gh-pages` iguales al cerrar la sesión.
- Diseño: bien. Sigue el Gestor de Branding; el subtítulo se redujo a 9 px para que quepa en una línea (el sistema dice 10 px).
- Pruebas: nota. No hay pruebas automáticas; hacen falta antes de programar el cálculo de precios.
