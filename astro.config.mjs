import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightThemeSix from '@six-tech/starlight-theme-six'
import { fileURLToPath } from 'node:url'

const customSiteTitle = fileURLToPath(new URL('./src/components/SiteTitle.astro', import.meta.url))

export default defineConfig({
  site: 'https://docs.asterisksuite.cloud',

  vite: {
    build: {
      cssMinify: 'esbuild',
      rollupOptions: {
        external: ['satteri']
      }
    },
    plugins: [
      {
        name: 'override-six-site-title',
        enforce: 'pre',
        resolveId(source, importer) {
          const isPackageSpecifier =
            source === '@six-tech/starlight-theme-six/overrides/SiteTitle.astro'
          const isThemeHeaderImport =
            source === './SiteTitle.astro' &&
            !!importer &&
            /starlight-theme-six[\\/]+src[\\/]+overrides[\\/]Header\.astro/.test(importer)

          if (isPackageSpecifier || isThemeHeaderImport) return customSiteTitle

          return null
        }
      }
    ]
  },

  integrations: [
    starlight({
      title: 'Asterisk Suite',
      description: 'Documentación funcional y técnica de Asterisk Suite',

      /** Banner de estado de la documentación en todas las páginas (ver src/routeData.mjs). */
      routeMiddleware: './src/routeData.mjs',

      plugins: [
        starlightThemeSix({
          navLinks: [
            { label: 'Docs', link: '/docs/' }
          ],
          footerText: 'Asterisk Suite — Documentación'
        })
      ],

      defaultLocale: 'es',

      locales: {
        root: { label: 'Español', lang: 'es' }
      },

      logo: {
        light: './public/logo-mark.png',
        dark: './public/logo-mark-white.png',
        alt: 'Asterisk Suite'
      },

      favicon: '/favicon.svg',

      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/asterisk-consul'
        }
      ],

      lastUpdated: true,

      customCss: ['./src/styles/custom.css'],

      components: {
        Sidebar: './src/components/Sidebar.astro'
      },

      head: [
        {
          tag: 'script',
          content: `
            window.addEventListener('load', function () {
              document.querySelectorAll('.container-sidebar-entry').forEach(function (entry) {
                var titleEl = entry.querySelector('.entry-title');
                if (!titleEl) return;
                var title = titleEl.textContent.trim();
                var hasCurrent = !!entry.querySelector('a[aria-current="page"]');
                var stored = localStorage.getItem('sidebar-' + title);
                if (hasCurrent) {
                  entry.classList.remove('collapsed');
                  entry.classList.add('is-expanded');
                } else if (stored === null) {
                  entry.classList.add('collapsed');
                  entry.classList.remove('is-expanded');
                }
              });
            });
          `
        },
        {
          tag: 'script',
          content: `
            (function () {
              function setupDocsBanner() {
                var banner = document.querySelector('.sl-banner');
                if (!banner) return;
                var button = banner.querySelector('.sl-docs-banner-close');
                if (!button) return;
                var storageKey = button.getAttribute('data-storage-key') || 'asterisksuite:docs-banner-dismissed';
                var stateKey = button.getAttribute('data-dismiss-key') || '';
                try {
                  if (stateKey && localStorage.getItem(storageKey) === stateKey) {
                    banner.style.display = 'none';
                  }
                } catch (error) {}
                button.addEventListener('click', function () {
                  banner.style.display = 'none';
                  try {
                    if (stateKey) localStorage.setItem(storageKey, stateKey);
                  } catch (error) {}
                });
              }
              if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', setupDocsBanner);
              } else {
                setupDocsBanner();
              }
            })();
          `
        }
      ],

      sidebar: [
        {
          label: 'Primeros pasos',
          items: [
            'primeros-pasos',
            'primeros-pasos/configuracion-inicial-empresa',
            'primeros-pasos/navegacion',
            'primeros-pasos/paneles'
          ]
        },
        {
          label: 'Productos',
          items: [{ autogenerate: { directory: 'configuracion/productos' } }]
        },
        {
          label: 'Contrapartes',
          items: [{ autogenerate: { directory: 'configuracion/contrapartes' } }]
        },
        {
          label: 'Depósitos y ubicaciones',
          items: [{ autogenerate: { directory: 'configuracion/depositos-ubicaciones' } }]
        },
        {
          label: 'Monedas y cotizaciones',
          items: [{ autogenerate: { directory: 'configuracion/monedas' } }]
        },
        {
          label: 'Secuencias y tipos de documento',
          items: [{ autogenerate: { directory: 'configuracion/documentos' } }]
        },
        {
          label: 'Impuestos y configuración fiscal',
          items: [{ autogenerate: { directory: 'configuracion/impuestos' } }]
        },
        {
          label: 'Cuentas contables',
          items: ['configuracion/contabilidad']
        },
        {
          label: 'Ventas',
          items: [{ autogenerate: { directory: 'procesos/ventas' } }]
        },
        {
          label: 'Compras',
          items: [{ autogenerate: { directory: 'procesos/compras' } }]
        },
        {
          label: 'Tesorería',
          items: [{ autogenerate: { directory: 'procesos/tesoreria' } }]
        },
        {
          label: 'Stock y fabricación',
          items: [{ autogenerate: { directory: 'procesos/stock' } }]
        },
        {
          label: 'Logística',
          items: [{ autogenerate: { directory: 'procesos/logistica' } }]
        },
        {
          label: 'Operaciones internacionales',
          items: [{ autogenerate: { directory: 'procesos/operaciones-internacionales' } }]
        },
        {
          label: 'RRHH',
          items: [{ autogenerate: { directory: 'procesos/rrhh' } }]
        },
        {
          label: 'Tareas',
          items: [{ autogenerate: { directory: 'procesos/tareas' } }]
        },
        {
          label: 'Reportes gerenciales',
          items: [{ autogenerate: { directory: 'procesos/reportes' } }]
        },
        {
          label: 'Administración',
          items: [
            'administracion',
            'administracion/centro-de-configuracion',
            'administracion/empresa',
            'administracion/planes-y-modulos',
            'administracion/seguridad',
            'administracion/conexiones-de-ia',
            'administracion/notificaciones',
            'administracion/auditoria',
            'administracion/papelera',
            'administracion/usuarios-roles-permisos',
            'administracion/usuarios-roles-permisos/gestionar-usuarios',
            'administracion/usuarios-roles-permisos/gestionar-roles'
          ]
        },
        {
          label: 'Solución de problemas',
          items: [{ autogenerate: { directory: 'solucion-de-problemas' } }]
        }
      ]
    })
  ]
})
