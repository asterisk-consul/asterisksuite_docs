---
title: Seguridad
description: Cambiar la contraseña y gestionar la seguridad de la cuenta.
sidebar:
  order: 3
---

## Para qué sirve

Permite **cambiar la contraseña** y gestionar aspectos de seguridad de la cuenta. Se accede desde **Configuración → Seguridad** (`/settings/security`).

## Permisos necesarios

:::note[Permisos necesarios]
- Cualquier usuario puede cambiar su propia contraseña.
:::

## Cómo cambiar la contraseña

1. Ir a **Seguridad**.
2. Completar:
   - **Contraseña actual** (mínimo 8 caracteres).
   - **Nueva contraseña** (mínimo 8 caracteres).
   - **Confirmar contraseña** (debe coincidir).
3. Presionar **Actualizar**.

Reglas:

- La nueva contraseña debe tener al menos **8 caracteres**.
- Debe ser **distinta** de la actual.
- Al cambiarla, se **cierran todas las sesiones** y se redirige al **login**.

## Perfil

Desde **Configuración → Mi perfil** (`/settings/profile`) podés editar el nombre, el correo y la foto de tu cuenta en una sola ficha. Seleccioná **Guardar cambios** para guardar lo que hayas editado. Si cambiás el correo, ingresá tu contraseña actual y usá el correo nuevo en el próximo inicio de sesión.

En la misma pantalla, **Preferencias de interfaz** permite elegir cuatro escalas (S, M, L y XL). El tamaño modifica los textos y acompaña el tamaño de botones, badges y controles. También podés elegir el menú lateral **Fijo** o **Superpuesto**; en este último modo, el menú desaparece al cerrarse y el logo cuadrado de Asterisk, centrado en el encabezado, lo abre al pasar el cursor o al tocarlo. El botón de panel junto al título permite abrirlo o cerrarlo. Al elegir una sección, una transición muestra únicamente sus opciones; podés volver un nivel con la flecha. Al elegir una opción final, el panel se cierra. También podés cerrarlo tocando el fondo. Estas preferencias se guardan automáticamente para tu usuario en el navegador actual.

Para cambiar la foto:

1. Elegí una imagen JPG, PNG, WebP o GIF de hasta 1 MB y 16 megapíxeles.
2. Revisá la vista previa y seleccioná **Guardar cambios**.
3. Para volver a mostrar tus iniciales, seleccioná **Quitar** y guardá el cambio.

La foto pertenece a tu cuenta y se conserva al volver a iniciar sesión o cambiar de empresa. Se muestra en el menú de usuario, la lista de usuarios y en CRM, junto al responsable, los miembros y los autores. En los GIF se usa el primer cuadro.

:::note[Actualización del backend]
La foto requiere la tabla `public.user_profile_avatars` en la base central de usuarios (`DATABASE_URL_PUBLIC`). Al actualizar una instalación existente, aplicá `prisma/migrations/20261203_user_profile_avatars/migration.sql` en esa base. Para una compilación local, ejecutá `pnpm exec prisma generate` y reconstruí o reiniciá el backend para que cargue el cliente de Prisma actualizado.
:::

## Mantener la sesión al iniciar

En la pantalla de inicio de sesión (`/login`), **Recordarme** define cómo se conserva la sesión:

- Si lo marcás, la sesión puede mantenerse al cerrar y volver a abrir el navegador, hasta siete días sin actividad.
- Si lo dejás desmarcado, se usan cookies de sesión del navegador y el acceso no se conserva al cerrar la sesión del navegador.

En ambos casos podés cerrar la sesión desde el menú de usuario. Si cambiás la contraseña, se cierran las sesiones activas.

## Problemas frecuentes

| Mensaje / síntoma | Causa | Solución |
|---|---|---|
| "Las contraseñas no coinciden" | La confirmación no coincide. | Reingresá la nueva contraseña. |
| "La nueva contraseña debe ser diferente" | Es igual a la actual. | Elegí otra. |
| Me sacó del sistema | Cambiar la contraseña cierra las sesiones. | Volvé a iniciar sesión. |

## Ver también

- [Usuarios, roles y permisos](/administracion/usuarios-roles-permisos/).
