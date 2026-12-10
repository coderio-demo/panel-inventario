## Why
PY-136 aborda las diferencias de existencias que aparecen cuando operarios registran entradas y salidas casi al mismo tiempo y las sugerencias obsoletas que aparecen al escribir rápido en el buscador. El saldo debe reflejar todos los movimientos aplicados y las sugerencias deben corresponder a la consulta visible, para que el equipo de almacén pueda confiar en el panel.

## What Changes
- Aplicar cada entrada y salida al saldo vigente y conservar los movimientos concurrentes en el historial.
- Evitar que una respuesta atrasada del buscador sustituya las sugerencias de la consulta actual.

## Capabilities
### New Capabilities
- `inventory-adjustments`: mantener consistentes el saldo y el historial al registrar ajustes concurrentes.
- `product-search`: mantener las sugerencias asociadas al texto de búsqueda vigente.

### Modified Capabilities
- Ninguna.

## Impact
El cambio afecta el dominio y el almacenamiento de existencias del servidor, el formulario y el cliente del buscador. El inventario inicial registrado en el historial se considera el saldo de partida; las entradas y salidas posteriores se aplican como incrementos o decrementos sobre el saldo vigente. En el buscador, mientras se espera la consulta actual no se muestran sugerencias de una consulta anterior y una respuesta atrasada no reemplaza la actual. No se amplía el alcance a persistencia en base de datos ni a otros flujos del inventario.
