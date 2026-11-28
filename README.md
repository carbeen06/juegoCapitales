# Aprende capitales

Aplicación web sencilla para practicar países, capitales y banderas. No necesita instalar dependencias.

## Cómo ejecutarla

Como la aplicación carga módulos JavaScript y un archivo JSON, ábrela desde un servidor local en lugar de abrir `index.html` directamente.

Desde la carpeta del proyecto, ejecuta:

```powershell
python -m http.server 8000
```

Después, abre <http://localhost:8000> en el navegador. También puedes usar una extensión como Live Server en Visual Studio Code.

## Qué puedes hacer

- Jugar de tres formas: escribir el país a partir de la capital, elegir la capital correcta o escribirla.
- Filtrar las partidas por continente y jugar con todos los países o con una cantidad aleatoria.
- Practicar con una lista de países, capitales y banderas, filtrada por continente.
- Repasar los errores al final de cada ronda.

Al cambiar el número de países, se selecciona automáticamente la opción de jugar con una cantidad limitada.

## Archivos principales

- `index.html`: estructura de las pantallas.
- `style.css`: estilos y adaptación a pantallas pequeñas y temas claros u oscuros.
- `app.js`: inicio de la aplicación y navegación entre pantallas.
- `countries.js`: carga y preparación de los datos.
- `game.js`: lógica de las partidas.
- `practice.js`: filtro y listado de estudio.
- `data/capitals.json`: capitales, continentes y nombres alternativos.

Las banderas se cargan desde FlagCDN, por lo que se necesita conexión a internet para verlas.
