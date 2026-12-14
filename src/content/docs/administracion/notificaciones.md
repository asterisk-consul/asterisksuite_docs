---
title: Notificaciones
description: Avisos de asignaciones y alertas operativas de la empresa.
sidebar:
  order: 4
---

## Campana de notificaciones

La campana de la barra superior reúne avisos dirigidos al usuario y alertas de la empresa. Al abrir u ocultar un aviso, desaparece hasta la próxima medianoche de Argentina. Si sigue pendiente, vuelve a aparecer al día siguiente; si se resolvió, deja de mostrarse. El descarte se conserva por usuario y empresa, incluso si cerrás la sesión o cambiás de dispositivo. El botón **Eliminar** quita definitivamente un aviso dirigido a vos.

El descarte persistente requiere aplicar la migración `20261030_notification_dismissals` a cada base de datos de empresa.

El botón **Preguntar a la ayuda**, junto a la campana, abre el asistente documental contextual. La campana concentra avisos; las preguntas sobre el uso del sistema se hacen desde el asistente. Consultá [Ayuda contextual](/administracion/ayuda-contextual/) para conocer su alcance.

Las asignaciones generan un aviso con el nombre de quien asignó, el registro relacionado y un acceso directo. Actualmente se notifican las asignaciones de capturas, órdenes y tareas de mantenimiento, y pedidos de venta. Podés abrirlo, ocultarlo hasta mañana o eliminarlo definitivamente.

Si tenés notificaciones sin leer, en la parte superior del panel aparece **Marcar todas como leídas**. Los avisos personales quedan en la lista y pasan a leídos, incluso los que no entran en la lista visible. El contador de la campana muestra las notificaciones sin leer y las alertas vigentes de la empresa. Para posponer los avisos nuevos, usá **Ocultar avisos nuevos hasta mañana**.

## Alertas de la empresa

La campana también puede mostrar autorizaciones fiscales próximas a vencer o agotar su numeración, obligaciones de impuestos y servicios que están por vencer o vencidas, cuotas de tarjetas corporativas próximas a vencer y liquidaciones de cobros con tarjeta pendientes. Estas alertas se consultan al abrir la campana. Al abrir una alerta operativa se oculta hasta el día siguiente. Las obligaciones y los vencimientos de tarjeta vuelven a aparecer si siguen pendientes y dejan de mostrarse cuando cambia su estado.

También se muestran productos que llegaron o bajaron del punto de reposición configurado, y cuentas corrientes de clientes o proveedores con saldo pendiente sin movimientos durante 30 días o más. El aviso de stock usa el disponible de cada depósito físico y solo considera políticas activas con punto de reposición mayor a cero. El aviso de cuenta corriente usa la fecha del último movimiento; no equivale a la fecha de vencimiento de una factura. Los saldos se expresan en la moneda base de la empresa.

Estas alertas se consultan al abrir la campana y llevan al módulo correspondiente. Requieren `stock.read` para reposición y `treasury.current_accounts.read` para saldos. Se actualizan al corregir el stock o registrar un movimiento en la cuenta corriente. Los cheques pendientes o confirmados también generan un aviso preventivo en la campana durante los dos días previos al vencimiento; al llegar la fecha, el aviso pasa al grupo de cheques que requiere una acción. Ambos abren la cartera filtrada. Los recordatorios desaparecen cuando el cheque se resuelve o sale del período de aviso.

Cada alerta respeta los permisos del módulo de origen. Las alertas de impuestos y autorizaciones fiscales llegan a quienes tienen permisos para administrar impuestos o autorizaciones. Si ninguna persona tiene esos permisos, se muestran a los usuarios con rol **ADMIN** o **OWNER** de la empresa. Tener solo permiso de lectura no agrega a una persona a esa audiencia. Las alertas de otras obligaciones siguen el permiso de lectura de pagos. Si no tenés acceso a Tesorería, tarjetas o autorizaciones fiscales, la campana no muestra las alertas de esa área.

## Canales disponibles

Los avisos se muestran dentro de Asterisk Suite. WhatsApp puede enviar las asignaciones de órdenes de venta al usuario asignado y resúmenes operativos a destinatarios configurados por la empresa.

### Activar WhatsApp

1. El administrador puede precargar el teléfono internacional (por ejemplo, `+54911XXXXXXXX`) al crear o editar el usuario. En celulares argentinos incluye el `9` después de `+54`, el código de área sin `0` y el número sin `15`. El número queda pendiente: el titular debe entrar a **Configuración → Notificaciones** y aceptar los avisos para habilitarlo. También puede cargar o cambiar su propio número desde allí.
2. Un **OWNER** o **ADMIN** entra a **Configuración → WhatsApp → Avisos operativos**. Desde ahí activa el canal y las categorías que quiere enviar. Para notificaciones CRM, activa **Asignaciones, miembros, comentarios y menciones de tareas**. Los cambios, movimientos, finalizaciones y reaperturas también se avisan al creador, responsable y miembros asociados, excepto a quien realizó la acción; esta categoría general se puede desactivar desde los ajustes de avisos en **Tareas**.
3. El backend debe tener configurados `OPENWA_BASE_URL`, `OPENWA_API_KEY`, `OPENWA_SESSION_ID` y `WHATSAPP_NOTIFICATIONS_ENABLED=true`.

Las OV asignadas se envían directamente a la persona responsable con un enlace absoluto que usa el subdominio de la empresa. El mensaje separa en líneas el número de OV, el cliente y la referencia para facilitar su lectura; también indica que se puede buscar por referencia o número si hace falta. Cuando la orden alcanza las condiciones configuradas para quedar **lista para entrega** (por ejemplo, el porcentaje de pago requerido y, si corresponde, una factura emitida), también se avisa a su responsable con el mismo formato. El aviso de disponibilidad se genera al pasar de pendiente a lista; no se repite en cada actualización de la orden. Ambos avisos usan la categoría **Asignaciones** y llegan al número habilitado del responsable.

Los saldos de clientes y proveedores se resumen cada día a las 09:00 cuando tienen saldo positivo y llevan 30 días o más sin movimientos. Esto mide antigüedad de cuenta y no representa una fecha de vencimiento de factura. A las 09:05 se revisan los cheques próximos a vencer dentro de los dos días siguientes y los vencidos pendientes. Estos resúmenes solo se envían a las personas configuradas para cada categoría.

Los avisos se agrupan por destinatario durante la ventana configurada. La cola envía un mensaje por vez y respeta una pausa mínima de 15 segundos entre mensajes para no disparar muchos avisos juntos. Si un usuario no tiene número válido o no aceptó WhatsApp, no recibe mensajes aunque esté seleccionado en una lista.

La configuración y la cola operativa requieren las tablas de WhatsApp Notifications del esquema público. Aplicá la migración del backend antes de activar esta función.

## Cuándo se actualizan los avisos

Los horarios corresponden a Argentina. A las 09:10 se actualizan las alertas de autorizaciones fiscales. Si están habilitados los recordatorios de anticipos, el sistema revisa cada hora, en el minuto 23, si hay anticipos con comprobantes compatibles que ya cumplieron el plazo configurado. La revisión genera avisos y deja la asociación del anticipo en manos de la persona autorizada.

## Problemas frecuentes

| Síntoma | Causa posible | Qué revisar |
|---|---|---|
| No aparece una asignación | La asignación no se completó o fue dirigida a otro usuario. | Revisá el responsable del registro y volvé a abrir la campana. |
| No llega el WhatsApp de una OV | Puede estar desactivado `WHATSAPP_NOTIFICATIONS_ENABLED`, faltar la migración de la cola, o no estar habilitados el canal, **Asignaciones** o el consentimiento del usuario. | Revisá el estado de avisos operativos en **Configuración → WhatsApp**, el teléfono y consentimiento del responsable, y los logs del backend para ver si el aviso fue omitido o quedó en reintento. |
| No llega el WhatsApp de una tarea | Puede faltar el `9` después de `+54` en un celular argentino, estar desactivado el canal o la categoría **Tareas**, no estar habilitado el módulo CRM/WhatsApp, o faltar el consentimiento del destinatario. | Revisá el número en **Configuración → Notificaciones**, activá el canal y la categoría de tareas en **Configuración → WhatsApp**, y consultá los logs del backend para ver el motivo de omisión o reintento. |
| No veo avisos fiscales o de Tesorería | El usuario no tiene acceso al módulo o no hay alertas vigentes. | Revisá los permisos de la empresa y el registro asociado. |
| La campana no se actualiza | Los avisos se consultan al abrirla. | Cerrá y volvé a abrir la campana. |

## Ver también

- [Impuestos y servicios](/procesos/tesoreria/impuestos-y-servicios/).
- [Tarjetas](/procesos/tesoreria/tarjetas/).
- [Autorizaciones fiscales](/configuracion/impuestos/autorizaciones-fiscales/).
