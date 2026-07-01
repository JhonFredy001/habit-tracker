# Rastreador de Hábitos 🔥

Una app web simple para registrar hábitos diarios y visualizar tu racha en un mapa de calor, inspirado en el gráfico de contribuciones de GitHub. Todo se guarda en el `localStorage` del navegador, sin necesidad de backend.

## Características

- Añadir y eliminar hábitos.
- Marcar un hábito como completado el día de hoy.
- Cálculo automático de la racha actual (días consecutivos).
- Mapa de calor de las últimas 18 semanas por hábito.

## Uso

No requiere instalación ni dependencias. Abre `index.html` en tu navegador:

```bash
open index.html   # macOS
xdg-open index.html   # Linux
```

## Estructura del proyecto

- `index.html` — Estructura de la página y plantilla de cada hábito.
- `style.css` — Estilos de la interfaz (tema oscuro).
- `script.js` — Lógica de la app: alta/baja de hábitos, cálculo de rachas y renderizado del mapa de calor.
