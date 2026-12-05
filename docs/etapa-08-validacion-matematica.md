# Validación matemática independiente — Etapa 08
Fecha: 2026-12-04. Pruebas QA08-M01–06 en tests/etapa08-validacion-matematica.cjs. Valores esperados calculados independientemente; ejecución CI pendiente al crear este documento.
## Inventario vigente
Diario 8.3848 kWh, semanal 41.924, anual 1676.96, mensual equivalente 139.7466666667; 5 días y 40 semanas. E= cantidad×W×h/1000; energía estimada, no medición. Caso heterogéneo adicional: 2×125 W×4h durante 3 días y 500 W×3h durante 5 días; diario 2.5, semanal 10.5, anual 210 (20 semanas), mensual 17.5 kWh.
## Escenario financiero ficticio
Costo 5000 MXN; generación inicial 1000 kWh/año; consumo 950; tarifa 3 MXN/kWh; 3 años; degradación 10%, crecimiento tarifa 5%, descuento 8%, mantenimiento 100 MXN/año, sin reemplazo.
| Año | Generación | Ahorro | Flujo | Acumulado |
|---|---:|---:|---:|---:|
| 0 | — | — | -5000 | -5000 |
| 1 | 1000 | 2850 | 2750 | -2250 |
| 2 | 900 | 2835 | 2735 | 485 |
| 3 | 810 | 2679.075 | 2579.075 | 3064.075 |
Generación: 1000×0.9^(t−1); ahorro: min(generación,950)×3×1.05^(t−1); flujo: ahorro−100. VAN = −5000 + 2750/1.08 + 2735/1.08² + 2579.075/1.08³ = 1938.470856830767 MXN. LCOE = (5000+Σ100/1.08^t)/(1000/1.08+900/1.08²+810/1.08³) = 2.24637091303758 MXN/kWh. TIR raíz del polinomio −5000x³+2750x²+2735x+2579.075=0, x=1+TIR, TIR=0.2866872423318988. Recuperación interpolada 1+2250/2735=1.8226691042047531 años. Saldo 3064.075 MXN. Tolerancia absoluta 1e-8, TIR 1e-9, residuo polinómico 1e-7. Resultados obtenidos/error: pendientes de ejecución CI; no se inventan.
## Otros casos
M05: referencia parcial histórica 5460 MXN, costo desconocido null, escenario independiente null, subtotal 3000, sin total agregado. M06: generación cero, mantenimiento 100 durante tres años, saldo −5300, VAN −5000−Σ100/1.08^t; LCOE/TIR/retorno null. Se conserva alcance de TIR del motor (flujos posteriores no negativos, raíz entre 0 y 100%); no se certifica validez universal. No se modifican motores. Modelos hipotéticos, no recomendaciones de inversión.

## Intervención 3 — 2026-12-04
Ejecución 47466816819: 38/38 Node, seis QA08-M01–06 aprobadas; Chromium y Firefox 39/39 cada uno; WebKit 39/39. Pages 47466816011 exitoso. Valores esperados acreditados dentro de tolerancias; no se registraron errores individuales exactos. 08.2 aceptada para casos matemáticos definidos. Nueva cobertura: QA08-I01 exportación vigente, I02 sincronización entre pestañas, R01 almacenamiento corrupto, R02 parámetros inválidos y recuperación. Nueva meta 167 (38+43×3). Pendiente ejecución de nuevas pruebas. No cambia código de aplicación.
