# Auditoría de dependencias: continuación posterior a la Etapa 05

Fecha de auditoría: 2026-12-03. Rama examinada: `develop/te1020-final`.
Documento de trabajo, **no** nueva definición del plan maestro ni acta de cierre.

## Procedencia y discrepancia documental

El historial de trabajo utiliza **nueve etapas**, con 01–02, 04 y 05 cerradas y la 03 pausada (P-023/P-024, precios SYSCOM). No se localizaron en el repositorio definiciones originales verificables, números P-XXX ni criterios de las etapas 06–09.

Una especificación previa de Eco Solare (sección «15. Etapas de implementación», proporcionada al proyecto) tiene **diez fases**:
1. Arquitectura del sitio.
2. Investigación e integración del catálogo.
3. Diseñador interactivo de superficies.
4. Optimización espacial.
5. Dimensionamiento y compatibilidad.
6. Motor comercial de cotizaciones.
7. Análisis energético y financiero.
8. Generación de documentos PDF.
9. Pruebas y optimización.
10. Publicación en GitHub Pages.

**No equiparar fase 6/7/8/9 de esa especificación con etapa 06/07/08/09 del seguimiento de nueve etapas.** Falta tabla de correspondencia validada y no se inventan P-XXX.

## Dependencias verificables

```mermaid
flowchart LR
  A[Inventario y configuración] --> B[Dimensionamiento y componentes]
  B --> C[Cotizador y evaluación económica]
  C --> D[Reporte documental e impresión PDF]
  D --> E[Validación integral del entregable]
  E --> F[Publicación autorizada]
  S[Precios SYSCOM P-023 y P-024 pendientes] -.-> C
  S -.-> D
```

- Ruta crítica funcional: consumos y configuración → técnica → resultados económicos → documento de propuesta → pruebas integrales → publicación **solo con permiso posterior**.
- Ruta crítica comercial condicional: precios comerciales certificados y disponibilidad → cotización vinculante. Esos datos **no** se reemplazan por supuestos.
- Trabajo paralelo: mejoras de accesibilidad, identidad, documentación, casos extremos y pruebas que no dependan de precios nuevos.
- Etapas 06–09: **sin asignación de nombre, requisito ni estado de cierre documental** hasta recuperar el plan maestro de nueve etapas.

## Avance de esta intervención: documento preliminar PDF

Al existir criterios expresos para los apartados «Presentación de la cotización», «Exportación a PDF» y «Validación», se construye exclusivamente una ficha documental en el cotizador ya existente:
- Identificador **local** y fecha de elaboración, no folio fiscal ni identificador comercial único.
- Resumen de potencia, modelo, cantidad y precio histórico de paneles.
- Precio total mostrado como «Por confirmar» cuando falten otros importes.
- Resumen de diseño conceptual, energía, almacenamiento académico e indicadores financieros vigentes si se calcularon.
- Fuentes, supuestos, advertencias, garantías y trámites sujetos a revisión.
- Integración en la página imprimible existente, conservando vistas y cotizador.
- T46–T47: pruebas automatizadas sin reducir T01–T45.

**Límites:** no se incorpora formulario de datos personales; no se inventan precios ni stock; no se garantiza ahorro, compatibilidad o interconexión. La exportación usa impresión a PDF ya implementada, no un CFDI. No sustituye inspección profesional ni validación visual manual del PDF.

## Pendiente para cerrar etapa numerada

1. Recuperar y reconciliar el plan maestro de nueve etapas con la especificación de diez fases.
2. Identificar el número de etapa y cada requisito original P-XXX.
3. Comparar la ficha existente con los criterios de aceptación originales; documentar faltantes.
4. Revisar visualmente la impresión PDF (paginación, logos, gráfica financiera, tablas, móvil) y completar las partes que correspondan al alcance.
5. Completar la suite de navegador en el último commit, registrar sus resultados y solo entonces considerar cierre funcional.
6. Mantener P-023/P-024 en pausa hasta precios SYSCOM del usuario.

## Restricciones preservadas

Solo rama `develop/te1020-final`; `main` no se modifica, no se fusiona ni se despliega. No se incorpora un precio supuesto como cotización actual.
