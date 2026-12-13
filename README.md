## Cómo ejecutarla

Descargar o clonar el repositorio y abrir `index.html` en el navegador.

## Pruebas

Requiere Node.js 18 o superior.

```
npm test
```

## Estructura

- `index.html`: pantalla y teclas.
- `estilos.css`: apariencia.
- `src/nucleo.js`: lógica de la calculadora (sin DOM).
- `src/ui.js`: conexión entre la interfaz y la lógica.
- `test/`: pruebas automáticas.
- `docs/`: documentación del proyecto (historias de usuario).
- `CHANGELOG.md`: registro de cambios por versión.

## Flujo de ramas

- `main`: versión estable.
- `pruebas`: verificación antes de publicar.
- `develop`: integración de las funcionalidades.
- `feature/HU-XX-...`: una rama por historia de usuario.
