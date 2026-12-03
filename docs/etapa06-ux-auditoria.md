# Etapa 06 — Identidad y experiencia: auditoría y avance

**Plan maestro confirmado por el usuario:** 01 Arquitectura e integración; 02 Caso de estudio e inventario; 03 Catálogo comercial; 04 Modelos de ingeniería; 05 Motor económico; **06 Identidad y experiencia**; 07 Reporte técnico-comercial; 08 Validación integral.

**Dependencia:** la Etapa 06 puede avanzar sin los precios SYSCOM P-023 y P-024 de la 03. La selección comercial, disponibilidad o vigencia de precios no se verifican aquí. Los módulos 07 y 08 pueden desarrollarse parcialmente sin el catálogo; el cierre comercial integral quedará condicionado a esos pendientes.

## Trazabilidad y límites

Los textos originales con la matriz de aceptación de Etapa 06 y los identificadores P-XXX **no aparecen en los archivos del repositorio auditados**. El historial de conversaciones menciona una asociación de P-002, P-004 y P-025 con identidad, tipografía y vistas 2D/3D; **esa asociación no se considera confirmación documental del catálogo de requisitos** hasta revisar la matriz original. No se inventan criterios de aceptación ni se declara cerrada la etapa por analogía.

El manual de marca Eco Solare v2 (6/11/2026) establece: verde #08783F, azul marino #092F4B, acentos turquesa #087F91 y amarillo #FFAD18; encabezados Lato y cuerpos Source Sans 3; preservar geometría de los logotipos originales.

## Auditoría de código y hallazgos

- Página principal `index.html`: se cargaban Lato/Source Sans 3, pero el estilo inicial del cuerpo indicaba Inter. **Corregido** a Source Sans 3; encabezados y botones usan Lato.
- Foco visible: se disponía de estilos locales en el inventario y la introducción; se añadió tratamiento general de foco visible para controles navegables.
- Movimiento reducido: la portada disponía de reglas parciales; se reforzó en la página principal y el cotizador (desactivar scroll suave y reducir animaciones/transiciones).
- Cotizador `facturacion/index.html`: los campos de consumo y tarifa tenían un contenedor `label` implícito; se añadieron relaciones explícitas `for` con sus IDs, sin cambiar su valor.
- Identidad: el cotizador utiliza logos oficiales a través de `assets/branding` con alternativa para modo oscuro; no se rediseñaron logos ni se introdujo Photon Labs.
- Vistas 2D/3D: se conservan, con prueba móvil automatizada para alternancia y visibilidad.
- Motor económico y `EcoState`: **sin cambios**, por tratarse exclusivamente de mejora UX.
- Reporte preliminar: conserva su función y las advertencias existentes.

## Pruebas agregadas

- T48: fuentes institucionales y foco visible en el inventario.
- T49: etiquetas explícitas consumo/tarifa y preferencia de movimiento reducido.
- T50: alternancia 2D/3D en viewport 390 × 844.

Se conservan T01–T47 y las 11 pruebas numéricas de Node por navegador. Requisitos de cierre que siguen abiertos: recuperar la matriz original de P-XXX y criterios de aceptación, ejecutar auditoría exhaustiva de contraste WCAG 2.2 AA (incluido lector de pantalla), capturas y revisión visual manual de tamaños de pantalla, y obtener validación de GitHub Actions en último commit.

**Estado documental: ETAPA 06 EN DESARROLLO.** No modifica la Etapa 03 ni constituye aprobación de precios, componentes, compatibilidad ni tarifas comerciales.
