---
title: Grupos de vendedores
description: Configurar los grupos que aparecen en Comisiones de venta.
sidebar:
  order: 4
---

## Crear y administrar grupos

En **ERP → RRHH → Grupos de vendedores** (`/erp/rrhh/seller-groups`), seleccioná la empresa en el selector general. Necesitás **Ver empleados** (`employees.read`) para consultar y **Editar empleados** (`employees.update`) para guardar cambios.

1. Elegí **Nuevo grupo** e ingresá su nombre.
2. Buscá empleados o socios vendedores y marcá los que correspondan.
3. Guardá el grupo. Podés editarlo desde el ícono de lápiz.

Cada vendedor pertenece a un grupo por empresa. Para moverlo, quitá su asignación del grupo anterior y agregalo al nuevo. Al eliminar un grupo se conservan los empleados y socios.

## Consultar el grupo en Comisiones de venta

En **Reportes → Comisiones de venta**, la columna **Grupo** muestra la etiqueta configurada para el vendedor. Usá el filtro **Grupo** de la tabla para limitar los resultados. Los cambios se reflejan al volver a generar el reporte, incluso para ventas históricas.

En reportes multiempresa, los grupos se configuran en cada empresa. El código se genera a partir del nombre al crear el grupo y se conserva al renombrarlo. Para agrupar resultados de distintas empresas bajo el mismo filtro, creá los grupos con el mismo nombre inicial.
