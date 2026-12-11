## ADDED Requirements

### Requirement: Sugerencias de la consulta vigente
La interfaz SHALL mostrar sugerencias correspondientes al texto que está escrito actualmente. Mientras la consulta vigente está pendiente no SHALL mostrar resultados de una consulta anterior, y una respuesta atrasada SHALL NOT reemplazar los resultados de la consulta vigente.

#### Scenario: PY-136 el texto cambia mientras se espera la búsqueda
- **GIVEN** se muestran resultados de la consulta `tor`, incluidos "Tuerca hexagonal M6" y "Tornillo hexagonal M6 x 30"
- **WHEN** la persona cambia el texto a `tornillo` y la consulta nueva sigue pendiente
- **THEN** las sugerencias de `tor` dejan de mostrarse mientras se espera el resultado de `tornillo`

#### Scenario: PY-136 una respuesta anterior llega después de la actual
- **GIVEN** la consulta `tor` está pendiente y luego se envía la consulta `tornillo`
- **AND** la respuesta de `tornillo` contiene "Tornillo hexagonal M6 x 30" y no contiene "Tuerca hexagonal M6"
- **WHEN** llega después la respuesta atrasada de `tor`, que contiene "Tuerca hexagonal M6"
- **THEN** las sugerencias siguen correspondiendo a `tornillo` y contienen "Tornillo hexagonal M6 x 30" pero no "Tuerca hexagonal M6"
