# Gestor de Acercamientos

Aplicación web para **acercar los precios de productos equivalentes entre marcas** y ganar más margen en los que están demasiado baratos.

> Estado (2026-12-22): **v0.1.0, solo la portada**. Todavía no carga datos ni calcula propuestas.
> Web: https://yakobarib.github.io/Gestor-Acercamiento/
> Instrucciones para agentes IA: [AGENTS.md](AGENTS.md). Historial: [CHANGELOG.md](CHANGELOG.md).

## El problema

Se trabaja el mismo producto en varias marcas (referencias equivalentes) y los precios varían mucho entre ellas. Los que quedan muy por debajo del resto dejan de ganar dinero.

## Qué hará la app (propuesta inicial)

1. **Cargar** las equivalencias y los precios (y costes, si se quiere ver margen).
2. **Agrupar** cada producto con sus equivalentes y compararlos por precio por litro (kilo en grasas).
3. **Detectar** los demasiado baratos y ordenarlos por lo que más conviene revisar.
4. **Proponer** un precio nuevo para cada uno, explicando el motivo.
5. **Decidir**: aceptar, ajustar o descartar cada propuesta.
6. **Exportar** los cambios aceptados a Excel (formato por definir, p. ej. para Skrit).

La app solo propone: ningún precio cambia sin que lo apruebe una persona.

## De dónde salen los datos

| Dato | Origen previsto |
|---|---|
| Equivalencias y litros | Gestor de Referencias (`Maestro Unificado/csv/cross_reference.csv`) |
| **PVP** (el precio que se acerca) y costes | **Archivo por decidir** (p. ej. exportación del Gestor de Tarifas o de Skrit) |

## Confidencialidad

Este repositorio es **público**: aquí solo hay código y documentación. Precios, costes, tarifas y resultados se quedan en el equipo (`datos/` y `salidas/`, excluidas de git).

## Planteamiento técnico

Web en HTML + JavaScript sin instalación, publicada en GitHub Pages desde la rama `gh-pages` (copia de `main`; se actualiza con `git push origin main main:gh-pages`). Cuando cargue datos, los leerá en el propio navegador para que los precios no salgan del equipo.

| Archivo | Qué es |
|---|---|
| `index.html` | La página |
| `css/branding.css` | Copia del Gestor de Branding (`dist/branding.css`). **No editar aquí** |
| `css/app.css` | Estilos propios |
| `js/app.js` | Menú, tema, diálogos y número de versión |

## Decisiones

- **2026-12-22:** el precio que se acerca es el **PVP**.

## Preguntas abiertas

1. **PVP:** ¿con o sin IVA?
2. **De dónde salen precios y costes:** ¿qué archivo exporta hoy el PVP y el coste?
3. **Referencia para subir:** ¿la media o mediana de las equivalentes, una marca de referencia, o un porcentaje por debajo de la más cara?
4. **Posición de cada marca:** ¿alguna debe quedar siempre más barata o más cara (p. ej. AD Parts frente a Castrol o Shell)?
5. **Límites:** ¿subida máxima por revisión, margen mínimo y redondeo?
6. **Alcance:** ¿solo lubricantes o también otros productos? ¿Qué gamas y marcas primero?
7. **Ventas:** ¿se quiere estimar el dinero extra con las unidades vendidas?
8. **Uso:** ¿solo en el equipo del usuario o compartida con más personas?
9. **Relación con el Gestor de Tarifas:** ya compara precios entre marcas; ¿los cambios aceptados deben volver allí?
