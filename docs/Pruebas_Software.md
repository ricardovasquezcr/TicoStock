# Pruebas de software de TicoStock

## Objetivo

Comprobar el inicio de sesión, los permisos por rol y las operaciones principales de clientes, productos, inventario, ventas y reportes.

## Ambiente

- Aplicación web local desarrollada con HTML5, CSS3 y JavaScript.
- Navegador Google Chrome.
- Persistencia de datos mediante `localStorage`.
- Credenciales de demostración incluidas en el archivo `README.md`.

## Casos ejecutados

| ID | Caso de prueba | Resultado esperado | Estado |
|---|---|---|---|
| CP-01 | Iniciar sesión como administrador | Se muestra el panel y el rol Administrador | Aprobada |
| CP-02 | Introducir credenciales incorrectas | El sistema rechaza el acceso y muestra un mensaje | Aprobada |
| CP-03 | Iniciar sesión como vendedor | No se muestran acciones exclusivas del administrador | Aprobada |
| CP-04 | Registrar y buscar un cliente | El cliente aparece en la tabla y en la búsqueda | Aprobada |
| CP-05 | Registrar y editar un producto | La información se guarda y se actualiza en inventario | Aprobada |
| CP-06 | Dejar un producto por debajo del mínimo | Se muestra la alerta de stock bajo | Aprobada |
| CP-07 | Registrar una venta válida | La venta se guarda y disminuye la existencia | Aprobada |
| CP-08 | Consultar reportes después de una venta | Los totales y el detalle reflejan la nueva venta | Aprobada |

## Resultado general

Los ocho casos funcionales definidos fueron aprobados. Las funciones principales del prototipo cumplen con el comportamiento esperado para la demostración académica.

## Limitación conocida

La información se almacena únicamente en el navegador. El proyecto no utiliza servidor, base de datos externa ni cifrado de credenciales; esas características se consideran mejoras para una versión de producción.
