## ADDED Requirements

### Requirement: Consistencia de ajustes concurrentes
El sistema SHALL aplicar cada entrada o salida al saldo vigente del producto y registrar su delta y saldo resultante como parte del mismo ajuste, sin perder movimientos concurrentes. La existencia SHALL coincidir con la suma de los deltas de todos los movimientos del historial, incluido el movimiento inicial.

#### Scenario: PY-136 la entrada se aplica antes que la salida
- **GIVEN** el producto TAL-ELE-13 tiene 24 unidades y su movimiento inicial registra 24
- **AND** Ana y Luis abrieron la ficha cuando mostraba 24 unidades
- **WHEN** Ana registra en concurrencia una entrada de 5 unidades y Luis una salida de 3, aplicándose primero la entrada
- **THEN** la existencia queda en 26 unidades
- **AND** el historial conserva el movimiento inicial de 24, la entrada de 5 con saldo 29 y la salida de -3 con saldo 26

#### Scenario: PY-136 la salida se aplica antes que la entrada
- **GIVEN** el producto TAL-ELE-13 tiene 24 unidades y su movimiento inicial registra 24
- **AND** Ana y Luis abrieron la ficha cuando mostraba 24 unidades
- **WHEN** Ana registra en concurrencia una entrada de 5 unidades y Luis una salida de 3, aplicándose primero la salida
- **THEN** la existencia queda en 26 unidades
- **AND** el historial conserva el movimiento inicial de 24, la salida de -3 con saldo 21 y la entrada de 5 con saldo 26
