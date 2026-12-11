---
title: Navegación general
description: Cómo moverse por el sistema.
sidebar:
  order: 3
---

## Para qué sirve

Reúne los conceptos básicos de navegación por Asterisk Suite.

## Empresa activa

El sistema es **multi-empresa**: siempre trabajás dentro de una **empresa activa**. Si pertenecés a más de una, la cambiás desde el selector del menú o **Seleccionar empresa** (`/select-company`). En la app, **Ctrl + Shift + E** abre el selector de empresas. Al ingresar por el subdominio propio de una empresa, se activa esa empresa; en una dirección compartida (por ejemplo, el host `dev`) se restaura la última empresa seleccionada. Escribir `dev` en la dirección no cambia por sí solo la empresa activa: para cambiarla, usá el selector. La selección se conserva al recargar, así que no hace falta borrar la caché del navegador. Si todavía no hay una selección válida para tu usuario, elegí una empresa una vez en `/select-company`.

## Menú y accesos

- El **menú lateral** agrupa los módulos por área (ERP, Stock, Logística, etc.).
- Cuando están disponibles para tu empresa y tus permisos, **Tareas** aparece debajo de **Tesorería** y **Reportes** debajo de **Stock**. **Tareas** abre directamente [Todos los tableros](/procesos/tareas/#inicio-del-crm-y-selección-de-tableros).
- Al seleccionar una sección con subopciones, se abre su primera página disponible; por ejemplo, **Configuración** abre el **Centro de configuración**. Las páginas sin subopciones abren directamente su destino. Las opciones se filtran según los permisos del usuario.
- En modo **Fijo**, el menú lateral permanece visible en pantallas amplias y se puede abrir o cerrar desde el encabezado en pantallas pequeñas.
- El **Centro de configuración** (`/settings`) reúne todos los parámetros.
- En **Mi perfil → Preferencias de interfaz** podés ajustar la escala de texto y el modo del menú lateral. En modo **Superpuesto**, el menú desaparece al cerrarse y el logo cuadrado del encabezado lo abre al pasar el cursor o al tocarlo. El botón de panel junto al título de cada página permite abrirlo o cerrarlo. Al elegir una sección con submenús, el panel muestra solo sus opciones con una transición; usá la flecha de volver para subir un nivel. El panel se cierra al elegir una opción final.
- El buscador global se abre con **Ctrl+K** (o **⌘+K** en Mac). Busca las páginas de forma recursiva, agrupa los resultados por módulo y muestra la sección de origen para distinguir destinos con nombres iguales, como **Comprobantes**. También encuentra palabras aunque se escriban sin tilde y solo ofrece páginas permitidas para tu rol.
- Cuando existe una pantalla anterior dentro de la aplicación, la barra superior muestra **Volver** y podés usar **Esc**. Si estás escribiendo o hay un diálogo, menú o selector abierto, **Esc** actúa primero sobre ese contexto y no cambia de página.

## Crear un registro con el teclado

En las páginas que tienen una única acción principal **Nuevo** o **Nueva**, presioná **Alt + N** para abrir la misma pantalla o formulario que abre el botón. En Stock funciona en el resumen y el listado de productos, categorías, etiquetas, atributos, unidades, depósitos, listas de precios, templates/componentes de costo y BOM. En la pantalla de costos, la acción sigue la pestaña seleccionada. También se aplica a partes interesadas, cheques, pagos y cobros, clientes, proveedores, socios, empleados y configuraciones de tesorería.

Cuando el atajo está disponible, el botón de creación muestra **Alt N** al pasar el cursor o enfocarlo con el teclado. El acceso global **Crear** de la barra superior aparece cuando complementa la acción principal; si repetiría un botón de creación que ya está destacado en la pantalla, se oculta y el atajo permanece junto a ese botón. En pantallas táctiles la indicación permanece visible. El atajo ejecuta el mismo botón y conserva las validaciones y permisos aplicados por esa pantalla. Para evitar acciones accidentales, **Alt + N** no actúa mientras escribís en un campo, editás contenido o tenés un diálogo abierto. Si una pantalla ofrece varias creaciones distintas, el atajo solo se habilita cuando existe una acción principal definida.

El mismo indicador se usa en otros botones con atajos, como **Guardar**, **Confirmar**, **Marcar pagado**, **Rechazar**, **Anular** e **Imprimir**. La combinación aparece al pasar el cursor o enfocar el botón y el tooltip también informa el atajo disponible.

En los detalles de ventas, compras y otros registros, **Alt + Shift + M** abre el menú **Más** cuando hay acciones secundarias disponibles. Cada opción habilitada muestra un número del **1** al **9**; mientras el menú está abierto, presioná ese número para elegirla. Las opciones que modifican o anulan información mantienen sus confirmaciones habituales.

## Perfil y cuenta

- **Mi perfil** (`/settings/profile`).
- **Seguridad** (`/settings/security`) para cambiar la contraseña.

## Módulos principales

- **ERP**: ventas, compras, tesorería, contabilidad, RRHH.
- **Stock**: catálogo, existencias, reposición y fabricación.
- **Logística**: viajes, despachos, flota y mantenimiento.
- **Operaciones internacionales**.
- **Configuración** y **Administración**.

## Listados y tablas

En las tablas que cuentan con una ficha, detalle o edición, podés hacer clic en cualquier parte de la fila para abrir ese registro. Los botones, enlaces y controles de la fila conservan su acción propia y no disparan la apertura general.

Los listados principales (**Ventas**, **Órdenes de venta**, **Remitos**, **Comprobantes de compra**, **Productos**, etc.) trabajan contra el servidor y no descargan el catálogo completo:

- **Paginación de 25 registros por página.** El pie de la tabla muestra el total de coincidencias (p. ej. *0 seleccionadas • 1.234 totales*) junto a los controles de página.
- **Búsqueda y ordenamiento en el servidor.** Escribí en el campo de búsqueda (por N°, tercero o descripción; en productos, por **nombre o SKU**) o hacé clic en un encabezado para ordenar. Cada cambio de búsqueda o filtro hace que la tabla vuelva a la **primera página** y recalcule el **total de coincidencias**.
- **Filtros avanzados aplicados antes de paginar**, de modo que el total y la cantidad de páginas corresponden a lo que realmente coincide. El botón **Filtros** muestra cuántas condiciones están activas; también podés abrirlo con **Ctrl + Shift + F**. Dentro del panel podés quitar condiciones individuales desde su resumen o limpiar todos los filtros avanzados. La búsqueda rápida de la tabla se conserva al limpiar esos filtros.
- **Columnas visibles y orden.** El botón **Columnas** de la barra abre el panel *Columnas visibles* para elegir qué información mostrar y reordenar las columnas arrastrándolas o usando las flechas. La visibilidad y el orden se guardan por usuario, empresa y tabla en el servidor, por lo que se mantienen al ingresar desde otro navegador o equipo. También hay un respaldo local si no hay conexión. El ícono **Restablecer** vuelve a la vista por defecto y sincroniza ese cambio.
- Las **columnas calculadas o técnicas** (totales, fechas de sistema, identificadores) ya no ofrecen filtros inválidos.

Este mismo comportamiento (25 registros, búsqueda y total en el pie) se repite en pantallas como [Disponibilidad](/procesos/stock/disponibilidad/) y [Reposición](/procesos/stock/reposicion/) de stock.

## Permisos

Lo que ves y podés hacer depende de tu **rol** y **permisos**. Si falta algo, revisá [Permisos y acceso](/solucion-de-problemas/permisos-y-acceso/).

## Ver también

- [Configuración inicial de la empresa](/primeros-pasos/configuracion-inicial-empresa/).
- [Centro de configuración](/administracion/centro-de-configuracion/).
