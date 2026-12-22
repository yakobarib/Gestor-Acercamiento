# AGENTS.md — Gestor de Acercamientos

Instrucciones para cualquier agente (Claude Code u otro) que trabaje en este proyecto.
Lee este archivo y el [README.md](README.md) antes de tocar nada.

## 1. Objetivo

Aplicación web **nueva** que estudia los precios de productos **equivalentes** entre marcas y **propone acercarlos**, sobre todo **subiendo los que están demasiado baratos**, para ganar más margen.

El precio que se compara y se propone mover es el **PVP** (decidido el 2026-12-22).

La aplicación **propone y el usuario decide**: nunca cambia un precio por su cuenta ni lo da por aprobado.

## 2. Idioma y tono

Español (España) en todo: interfaz, documentación, commits y mensajes. El usuario no es programador de oficio: explica en lenguaje llano y separa lo *verificado* de lo *supuesto*.

## 3. Confidencialidad (regla principal)

**El repositorio `yakobarib/Gestor-Acercamiento` es PÚBLICO.**

- **Nunca** subas precios, costes, márgenes, descuentos, rapels, tarifas, listados de clientes ni ventas: ni en datos, ni en código, ni en pruebas, ni en documentación, ni en mensajes de commit, ni en capturas.
- Los datos reales van en `datos/` y los resultados en `salidas/`. Ambas carpetas están en `.gitignore`.
- Para pruebas y ejemplos usa datos **inventados**, en `ejemplos/`.
- La app no envía precios a ningún servidor ni servicio externo.
- Antes de cada commit revisa `git status` y el diff: si hay un Excel o CSV fuera de `ejemplos/`, no lo subas.

## 4. Reglas de datos

Heredadas del [Gestor de Referencias](../Gestor%20Referencias/AGENTS.md), que es la fuente única de referencias y equivalencias.

1. **Las referencias son TEXTO, siempre.** Convertirlas a número pierde ceros y rompe códigos como `1E3…`.
2. **No inventes equivalencias.** Solo se comparan productos que figuran como equivalentes en la fuente. `SIN EQUIVALENCIA`, `FUERA DE TARIFA`, `PENDIENTE DE CRUCE`, etc. no son referencias.
3. **Compara lo comparable:** mismo grupo de equivalencia y mismo formato. Entre formatos cercanos (180/185/208 L) se compara por **precio por litro**, y se avisa.
4. En **grasas** la columna `LITROS` guarda **kilos**: el precio es por kilo.
5. Las referencias `SIN_VERIFICAR`, sustituidas, descatalogadas o dudosas se marcan en pantalla; no se ocultan.
6. Los archivos de otros proyectos son de **solo lectura** desde aquí. Si falta o falla un cruce, anótalo y corrígelo en el Gestor de Referencias, no aquí.

## 5. Reglas de la propuesta de precios

**Provisionales, pendientes de confirmar con el usuario** (ver README, «Preguntas abiertas»). No las des por buenas ni las escondas en el código: deben ser ajustes visibles en la app.

- La prioridad es **subir los baratos**. Bajar un precio nunca se propone por defecto.
- El precio más caro del grupo no es por sí solo el objetivo: un precio raro (error de tarifa, oferta) no debe arrastrar a los demás. Los casos extremos se señalan para revisar.
- Cada subida tiene un tope máximo.
- Cada propuesta explica **con qué se compara y por qué**, con precio actual, precio propuesto, diferencia y margen antes y después (si hay coste).

## 6. Mantenimiento con cada cambio

El usuario ha pedido que el repositorio se mantenga al día **con cada cambio**:

1. Actualiza `README.md` si cambia qué hace la app o cómo se usa, y este archivo si cambia una regla.
2. Añade una línea en [CHANGELOG.md](CHANGELOG.md) con fecha `AAAA-MM-DD`.
3. Commit pequeño y descriptivo en español, y **push a `origin main` y a `gh-pages`** (`git push origin main main:gh-pages`) sin esperar a que se pida.
4. Pide confirmación para `push --force`, `reset --hard`, reescribir historial o borrar archivos.

## 7. Cómo trabajar

- El estilo lo marca el [Gestor de Branding](../Gestor%20Branding/AGENTS.md). `css/branding.css` es copia de su `dist/`: no se edita aquí.
- La web se publica en GitHub Pages desde la rama `gh-pages`, que es siempre igual a `main` (no se trabaja en ella): lo que se sube queda a la vista de cualquiera.
- Con cada versión nueva, sube `VERSION` en `js/app.js`.

- Antes de programar una función nueva, confirma las preguntas abiertas que le afecten.
- Mantén la app sencilla, en línea con las otras del usuario.
- Los cálculos de precios llevan pruebas con datos inventados.
- Ante la duda, pregunta. Lo pendiente se anota en el README.
