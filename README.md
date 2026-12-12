# TicoStock – Sistema Web de Ventas e Inventario

Proyecto académico desarrollado con HTML, CSS y JavaScript. Permite demostrar la administración básica de clientes, productos, inventario y ventas desde un navegador.

## Funciones incluidas

- Inicio de sesión con roles de administrador y vendedor.
- Panel principal con indicadores del negocio.
- Registro, edición, búsqueda y activación de clientes.
- Registro y edición de productos.
- Control de existencias y alertas de stock bajo.
- Registro de ventas y actualización automática del inventario.
- Reportes básicos de ventas y existencias.
- Almacenamiento local de la información mediante `localStorage`.

## Credenciales de prueba

### Administrador

- Usuario: `admin`
- Contraseña: `admin123`

### Vendedor

- Usuario: `vendedor`
- Contraseña: `venta123`

## Cómo abrir el proyecto en Visual Studio Code

1. Descomprima la carpeta `TicoStock`.
2. Abra Visual Studio Code.
3. Seleccione **Archivo > Abrir carpeta**.
4. Elija la carpeta `TicoStock`.
5. Instale la extensión **Live Server**, si todavía no la tiene.
6. Abra el archivo `index.html`.
7. Presione el botón **Go Live** ubicado en la esquina inferior derecha.
8. La aplicación se abrirá en una dirección similar a `http://127.0.0.1:5500`.

## Estructura del proyecto

```text
TicoStock/
├── index.html
├── css/
│   └── styles.css
├── docs/
│   ├── Modelo_C4_Contexto.png
│   ├── Modelo_C4_Contenedores.png
│   ├── Modelo_C4_Componentes.png
│   ├── Estimacion_Costos_TicoStock.xlsx
│   └── Pruebas_Software.md
└── js/
    └── app.js
```

## Explicación sencilla del código

- `index.html`: contiene las pantallas, tablas, formularios y botones.
- `css/styles.css`: controla los colores, tamaños, menú lateral, tarjetas y adaptación a diferentes pantallas.
- `js/app.js`: contiene los datos de prueba y la lógica de inicio de sesión, clientes, productos, ventas, inventario y reportes.

## Consideración importante

Los datos se guardan en el navegador mediante `localStorage`. Por eso el proyecto funciona sin instalar una base de datos. Si se eliminan los datos del navegador o se utiliza otra computadora, la aplicación volverá a sus datos iniciales.

## Documentación final

La carpeta `docs` contiene los tres niveles del modelo C4 utilizados en la entrega, la estimación de esfuerzo y costo basada en la plantilla del curso y el registro de las pruebas funcionales ejecutadas.

