---
title: Cuentas corrientes
description: Saldos a cobrar y a pagar por cliente, proveedor o empleado.
sidebar:
  order: 4
---

## Para qué sirve

Las **cuentas corrientes** muestran los **saldos** de cada tercero: cuánto te deben (a cobrar) y cuánto debés (a pagar). Se administran en **Tesorería → Cuentas Corrientes** (`/erp/treasury/current-accounts`).

## Permisos necesarios

:::note[Permisos necesarios]
- Ver cuentas corrientes (y permisos de pagos/cobros para registrar movimientos).
- Solo OWNER o ADMIN puede eliminar un ajuste manual de corrección de saldo.
:::

## Vistas y filtros

Si el tercero tiene anticipos con saldo, aparece un aviso compacto y **Resolver asociaciones**. El asistente muestra los anticipos y los documentos pendientes, sus monedas y su seguimiento. Podés distribuir un anticipo entre varios documentos, reservarlo para futuras facturas con motivo y fecha, o marcarlo **En revisión**. Los anticipos ya aplicados completamente desaparecen del disponible. También aparecen pagos o cobros normales confirmados que todavía no tienen ningún documento asociado; se pueden imputar a varios documentos desde esta cuenta. Los movimientos con retenciones o que ya tengan alguna asociación quedan fuera de esta ayuda.

La asociación conserva el historial y la fecha del pago; no agrega otra entrada o salida de dinero. El documento reduce su pendiente y deja de aparecer entre los pendientes al quedar saldado. Ver requiere `payments.read`; asociar requiere además `payments.update` y acceso a los comprobantes. El recordatorio de campanita se configura desde los pendientes del resumen de tesorería. Más detalles en [Anticipos y asociaciones asistidas](/procesos/compras/pagos/#anticipos-y-asociaciones-asistidas).

### Cerrar diferencias de comprobantes

Desde **Acciones de cuenta → Cerrar diferencias de comprobantes**, podés ajustar el remanente de un saldo inicial a pagar o cobrar, una factura o una orden de venta que ya tenga un pago aplicado. Si el circuito cobra sobre factura, se ofrece la factura. Si cobra sobre OV o admite ambas bases para la misma operación, se ofrece la OV una sola vez. Los saldos iniciales se consultan por separado.

OWNER/ADMIN configura un porcentaje restante y un importe máximo por moneda. El pendiente del comprobante debe cumplir ambos límites. Elegí el comprobante y confirmá el importe con fecha y motivo. **Cerrar diferencias de comprobantes** afecta solo el pendiente del documento. El ajuste aparece en **Ajustes del comprobante**, donde OWNER/ADMIN puede revertirlo. La cuenta corriente conserva su saldo.

Cuando también corresponde corregir la cuenta, usá **Acciones de cuenta → Registrar ajuste de saldo**. Indicá el saldo correcto y, si el ajuste reduce el saldo, abrí **Asociar remanentes de comprobantes**. Podés seleccionar varios comprobantes elegibles si el total aplicado cabe en la reducción. Los importes en otra moneda se valúan con la cotización registrada en cada comprobante. Al confirmar, se guarda un solo movimiento en la cuenta corriente y se saldan los comprobantes seleccionados. OWNER/ADMIN puede quitar ese movimiento desde el historial para restituir el saldo y las aplicaciones vigentes.

Ambas acciones conservan los importes pagados o cobrados y se reflejan en los pendientes del flujo de caja. En empresas existentes, aplicá la migración tenant `20261209_document_balance_adjustments` antes de desplegar el cambio. Los ajustes históricos conservan su vínculo original.

- Pestañas **Activas** e **Historial**.
- Filtro por **tipo de tercero**: Cliente, Proveedor o Empleado.
- Filtro por **saldo**: positivo, negativo o en cero.

La tabla muestra **tercero**, **tipo**, **última actividad** y **saldo**. Usá el selector **Moneda nativa / Dólares** en el listado o en el detalle para elegir una sola moneda de visualización.

- **Moneda nativa** es la opción inicial y muestra los saldos en la moneda base configurada para la empresa.
- **Dólares** conserva los importes registrados en USD y convierte los demás movimientos con su cotización registrada o con una cotización histórica disponible para su fecha. En esta vista, los ajustes de cambio que solo valúan el saldo en moneda base tienen efecto cero en USD.

La elección se aplica a los saldos, los movimientos y las exportaciones, y se conserva al entrar desde el listado a una cuenta y volver con **Volver**. Si falta una cotización o el saldo depende de movimientos que el extracto no contiene, los importes y los saldos que no se pueden calcular se muestran con un guion. Esta consulta deja intactos los comprobantes, los pagos y la contabilidad.

## Movimientos

El saldo se compone de movimientos como:

- **Cobro** / **Pago**.
- **Anticipo**.
- **Préstamo** y **pago de préstamo**.
- **Ajuste**.
- **Transferencia**.
- **Cheque emitido**, **cheque recibido** y **cheque rechazado**.
- **Retenciones** practicadas a proveedores o sufridas de clientes.

Cuando se paga o cobra un comprobante en **USD**, se conserva la cotización histórica de la factura y se calcula el saldo pendiente en USD. La cotización efectiva del movimiento valúa el pago o cobro en moneda base. El sistema no agrega compensaciones automáticas por diferencia de cambio. Si existe una diferencia comercial documentada, se refleja mediante la nota de débito o crédito correspondiente. La cuenta corriente conserva las valuaciones de los comprobantes y del pago.

Al confirmar un pago o cobro **A cuenta**, el saldo disponible se registra en la cuenta corriente del cliente o proveedor. Cuando se aplica a una factura, a un saldo inicial o a una OV permitida por el circuito, disminuye el disponible y se registra la imputación en el comprobante sin duplicar el saldo. En el detalle de la cuenta, estos movimientos se identifican como **A cuenta**. Si se quita la aplicación, el importe vuelve a quedar disponible.

### Facturas y órdenes de venta en la cuenta corriente

En el circuito **OV y luego factura**, una factura directa suma su importe completo a la deuda del cliente. Si parte de una orden de venta, el crédito **Reemplazo OV → factura** descuenta como máximo la deuda provisoria de esa orden que aún queda por reemplazar. Consultá el [ejemplo de facturación parcial](/procesos/ventas/facturacion/#facturas-directas-y-reemplazo-de-deuda-de-la-ov).

Los movimientos de una OV en estado **Lista despacho** siguen visibles. El historial excluye los de una OV **Cancelada** o una factura **Anulada**, tanto en moneda base como en la vista en USD.

## Saldo inicial

Desde la pantalla se puede registrar un **saldo inicial** por tercero, para migrar cuentas existentes.

Cuando un saldo inicial confirmado de proveedor representa un **crédito a nuestro favor**, abrí su comprobante y usá **Aplicar saldo a favor**. El documento `SI-P` tiene total negativo. El sistema lo habilita como anticipo interno para aplicarlo a una o varias facturas del mismo proveedor. No genera caja ni banco ni duplica el movimiento de cuenta corriente original. Podés usar **Quitar aplicación** desde el detalle del crédito para recuperar el disponible y devolver el pendiente a la factura. Antes de anular el saldo inicial, quitá las aplicaciones del anticipo asociado.

Desde su movimiento en el detalle de la cuenta corriente podés abrir el saldo inicial. En el comprobante, la sección **Pagos y cobros asociados** muestra los movimientos vinculados, el estado, la fecha, el medio, el importe aplicado y el total del pago o cobro. Los movimientos anulados o revertidos se identifican como vínculos históricos y no se consideran vigentes para el saldo. Si tenés `payments.read`, podés abrir cada movimiento desde esa sección.

## Retenciones en cuenta corriente

Desde **Acciones de cuenta → Registrar retención** podés cargar retenciones sugeridas por el motor fiscal o agregarlas manualmente. Está disponible para clientes, proveedores y entidades habilitadas. Se registra la retención en el módulo fiscal y se descuenta de la cuenta corriente; no crea un pago o cobro ni genera movimientos de caja o banco.

La moneda y el tipo de cambio se informan igual que en pagos y cobros. Si la retención se aplica al **saldo inicial**, el sistema también aumenta el importe pagado de ese documento y reduce su pendiente convertido a la moneda del saldo inicial. Si no seleccionás el saldo inicial, el movimiento afecta solo la cuenta corriente y el registro fiscal.

Si una retención activa ya fue registrada pero quedó sin documento, usá **Acciones de cuenta → Imputar retenciones existentes** (`treasury.current_accounts.create`). Elegí la factura o el saldo inicial y seleccioná las retenciones libres que correspondan. El sistema aumenta el importe aplicado al documento, conserva el movimiento original de la retención y no vuelve a mover caja ni banco. No se ofrecen retenciones en borrador, ya imputadas o incluidas en un pago que ya tiene comprobantes asociados.

Las retenciones practicadas aparecen entre las retenciones pendientes de asociar a un VEP. Las retenciones sufridas se muestran en la vista **Sufridas** del módulo fiscal.

## Detalle por tercero

Al abrir un tercero (`/erp/treasury/current-accounts/[partyId]`), el **resumen del saldo** queda visible y podés alternar entre dos pestañas:

- **Detalle de la cuenta**: historial de movimientos, seleccionado por defecto al entrar.
- **Análisis de la cuenta**: evolución y composición de los movimientos.

En el encabezado del detalle, usá los iconos **Exportar Excel** e **Imprimir**. El nombre de cada acción aparece al pasar el cursor o al enfocarla con el teclado. La planilla incluye en la descripción el número del pago o cobro, el medio y el número del cheque cuando se utilizó.

En **Historial de movimientos**, el botón del ojo abre el detalle del movimiento. Para pagos y cobros muestra el medio utilizado, los comprobantes asociados y, si corresponde, los cheques.

Los filtros de tipo y descripción aceptan tanto el código del movimiento como su nombre visible, por ejemplo **Pago**, **Cobro**, **A cuenta** o **Saldo inicial**.

Al abrir un movimiento y volver al detalle, se conserva la pestaña activa y la posición de scroll.

OWNER y ADMIN pueden eliminar un **ajuste manual de corrección de saldo** desde su fila. Se envía a la papelera y el saldo corrido de la cuenta se recalcula. Esta opción no aparece para facturas ni pagos: esos movimientos deben anularse desde el módulo que los originó para conservar su trazabilidad.

Una **NC/ND confirmada sin factura de origen** también puede anularse y enviarse a la papelera desde Compras o Ventas si no tiene pagos, documentos relacionados ni otros movimientos. Se retira su movimiento activo y se recalcula la cuenta corriente en la misma operación; el comprobante se conserva en la papelera para auditoría y restauración.

## Reglas y consideraciones

- Los saldos se expresan en la **moneda base**.
- Al anular un pago o cobro se retiran también sus compensaciones automáticas de cambio históricas. Al volver a confirmarlo no se generan nuevas compensaciones. Corregir la cotización de un pago confirmado también retira esas compensaciones anteriores y recalcula el saldo corrido.
- Los movimientos se generan desde documentos, pagos, cobros y cheques.
- Para incorporar anticipos confirmados anteriores a este comportamiento, ejecutar una vez `prisma/repairs/20261111_backfill_advance_current_accounts.sql` en cada base tenant. El script solo agrega el saldo aún disponible y recalcula la cuenta corriente; no modifica documentos, aplicaciones, caja ni bancos.
- Un saldo positivo/negativo indica a favor o contra el tercero según el tipo.

## Problemas frecuentes

| Mensaje / síntoma | Causa | Solución |
|---|---|---|
| El saldo no coincide | Falta registrar un cobro/pago o el saldo inicial. | Revisá los movimientos del tercero. |
| No aparece el tercero | No tiene movimientos. | Registrá un movimiento o saldo inicial. |

## Ver también

- [Cobros](/procesos/ventas/cobros/) y [Pagos](/procesos/compras/pagos/).
- [Cheques](/procesos/tesoreria/cheques/).
