# IntegraciónCRM

Sitio web estático de [integracioncrm.com](https://integracioncrm.com), desplegado en **Cloudflare Workers** con assets estáticos (`wrangler.jsonc`).

## Contenido

- Portada con servicios y formulario de auditoría
- Páginas SEO para Zoho CRM, automatización, integraciones API y reporting
- Solución específica para centros de FP, academias y entidades de formación
- Página de presentación de Mario Herrero Delgado y el enfoque del proyecto
- Auditoría CRM gratuita
- Solicitud de reunión por Google Meet o Microsoft Teams
- Sitemap XML, metadatos sociales y datos estructurados JSON-LD

## URLs

**Todas las páginas usan URLs limpias** con `index.html` dentro de su carpeta
(`/servicios/migracion-crm/`). No existe ninguna URL con extensión `.html`.

Las URLs antiguas con `.html` redirigen con **301** desde [`_redirects`](_redirects).
Al añadir una página hay que actualizar a la vez: el `<link rel="canonical">`,
[`sitemap.xml`](sitemap.xml) y el menú (ver abajo).

## Navegacion y pie

El menú es **HTML estático e idéntico en las 21 páginas**, con `aria-current="page"`
en el enlace de la sección activa. No lo genera JavaScript: hacerlo provocaba un salto
visual al cargar y dejaba el menú vacío sin JS.

El pie es igualmente identico en todas las paginas e incluye los enlaces a las tres
paginas legales.

Para cambiar el menu o el pie hay que editarlos en todas las paginas a la vez (los bloques
`<nav id="main-nav" …>…</nav>` y `<footer class="site-footer">…</footer>`).

## Formularios

Los tres formularios (portada, auditoría y reserva de reunión) envían directamente a
**Formspree** (`https://formspree.io/f/mrpbzgal`) por `fetch`. Si JavaScript falla, el
formulario hace un POST nativo al mismo endpoint, así que el envío nunca se pierde.

- `_subject` define el asunto del aviso por correo.
- `_gotcha` es el honeypot antispam nativo de Formspree (funciona también sin JS).
- `tipo` distingue de qué formulario procede cada solicitud.

Tras un envío correcto, la auditoría y la reunión llevan a [`/gracias/`](gracias/index.html)
(la descarga del checklist no: muestra el enlace al PDF en la misma página). Es `noindex`
y no va en el sitemap. Las visitas a `/gracias/` en Cloudflare Web Analytics son el número
real de solicitudes, porque Cloudflare cuenta también a quien no acepta cookies.

> Formspree es un proveedor estadounidense. La política de privacidad ya lo declara como
> encargado del tratamiento y ampara la transferencia internacional en el capítulo V del
> RGPD (apartados 5 y 6 de `/privacidad/`).

## Endpoint propio `/api/contacto` → panel interno

Además de Formspree, cada envío se copia a `/api/contacto` ([`worker.js`](worker.js) →
[`functions/api/contacto.js`](functions/api/contacto.js)), que lo valida y lo guarda en la
tabla `contactos` de Supabase ([`supabase/schema.sql`](supabase/schema.sql)). De ahí lo lee
la sección Leads del panel interno
([integracionCRM-panel](https://github.com/marioherrerodelgado/integracionCRM-panel)).

La copia no se espera: si Supabase falla, el aviso por correo de Formspree llega igual.

- **No hay secretos.** El Worker guarda cada solicitud llamando a la función
  `registrar_contacto` ([`supabase/formularios.sql`](supabase/formularios.sql)) con la
  clave *publishable*, que es pública y está en `vars` de [`wrangler.jsonc`](wrangler.jsonc).
  La función valida los datos y limita abusos (5 envíos por email y hora, 60 en total).
  Antes se usaba la clave `service_role` como variable del dashboard y se borró en un
  deploy: las variables creadas a mano en Cloudflare se pierden al publicar.
- `GET /api/contacto/estado` comprueba, sin guardar nada, que la web puede escribir en
  Supabase. El panel lo muestra en Bienvenida y en Datos.
- Quién puede ver los leads en el panel: tabla `panel_usuarios` de Supabase.
- Opcional: un binding de Email Sending llamado `EMAIL` con `integracioncrm.com`
  verificado como dominio remitente, para avisar sin depender de Formspree.

## Contador de visitas propio

Cloudflare Web Analytics muestrea (apunta 1 de cada 10 páginas vistas) y contaba también
las pruebas en `localhost`, así que con poco tráfico no servía. `script.js` envía cada página
vista a `POST /api/visita` ([`functions/api/visita.js`](functions/api/visita.js)), que filtra
robots y la pasa al CRM (la dirección sale del secreto `CRM_ENTRADA`), que la suma por día.
Sin cookies ni identificadores: página, dominio de procedencia, campaña (`utm_…`), país, tipo de
dispositivo y si es el inicio de una visita. Solo cuenta en `integracioncrm.com`; `?no-contar` en cualquier
página excluye ese navegador. Se ve en el CRM:
Performance global → Visitas a las webs.

## Si falla el CRM

- Al enviarse un formulario, si el CRM no confirma en 8 segundos que lo ha guardado, sale un segundo
  correo por Formspree con el asunto «REVISAR: puede faltar en el CRM» (`avisarSiFaltaEnCrm`, en `script.js`).
- [`vigilancia.yml`](.github/workflows/vigilancia.yml) comprueba además `/api/contacto/estado` unas pocas
  veces al día y abre una incidencia si no responde bien. Cada publicación la reactiva por si GitHub la paró.

## Despliegue

```bash
npx wrangler deploy
```

Configuración relevante en [`wrangler.jsonc`](wrangler.jsonc):

- `assets.binding: "ASSETS"` — **obligatorio**. Sin él, `env.ASSETS` es `undefined` y el
  Worker lanza un error 1101 (HTTP 500) en toda ruta que no sea un asset existente.
- `assets.not_found_handling: "404-page"` — sirve [`404.html`](404.html) con status 404.
- [`.assetsignore`](.assetsignore) impide que el código fuente, el README y la
  configuración se publiquen como ficheros estáticos.

## Desarrollo local

```bash
npx wrangler dev
```

Reproduce redirecciones, cabeceras de [`_headers`](_headers), página 404 y el endpoint
`/api/contacto`. Un servidor estático simple (`python3 -m http.server`) no reproduce nada
de eso.

## Paginas legales

Titular: Mario Herrero Delgado · NIF 05959518B · Avenida Guadalajara 26, 28032 Madrid ·
info@integracioncrm.com. Estos datos aparecen en [`/aviso-legal/`](aviso-legal/index.html)
y [`/privacidad/`](privacidad/index.html); si cambian, hay que actualizarlos en ambas.

- [`/aviso-legal/`](aviso-legal/index.html) — art. 10 LSSI-CE.
- [`/privacidad/`](privacidad/index.html) — RGPD y LOPDGDD. Declara los encargados (también
  Anthropic, la IA que lee las solicitudes en el CRM) y las transferencias internacionales.
- [`/en/privacy/`](en/privacy/index.html) — la misma política en inglés, `noindex`. **Si cambia
  una, hay que cambiar la otra.**
- [`/cookies/`](cookies/index.html) — detalla las cookies de Google Analytics y el
  mecanismo de consentimiento.

Los tres formularios incluyen una casilla de consentimiento obligatoria (`name="consentimiento"`)
con enlace a `/privacidad/`.

## Analitica

Google Analytics 4 (`G-HBV9Z3WRQR`) con **consentimiento previo**, en `script.js`.

`gtag.js` **no se descarga** hasta que la persona pulsa «Aceptar»: sin aceptacion no hay
peticion a Google ni cookie alguna (art. 22.2 LSSI-CE). Al rechazar o revocar se eliminan
las cookies `_ga*` ya instaladas. Los usos publicitarios de Consent Mode v2
(`ad_storage`, `ad_user_data`, `ad_personalization`) quedan denegados siempre.

La decision se guarda en `localStorage` bajo `icrm-consent` (`granted` / `rejected`) y se
puede cambiar desde `/cookies/` con `[data-consent-reset]`.

> ⚠️ Verificar Search Console **por DNS o por meta tag**, nunca por Google Analytics: el
> rastreador no ve el snippet porque solo se inyecta tras el consentimiento.

Si se cambia el ID de medicion hay que actualizarlo en `script.js` (`ANALYTICS_ID`) y en
el nombre de cookie `_ga_<ID>` documentado en `/cookies/`.

## Analitica

- **Google Analytics 4** (`G-HBV9Z3WRQR`) y **Microsoft Clarity** (`yjy1ay15fi`, mapas de
  calor y grabacion de la navegacion) se cargan **solo tras aceptar las cookies**
  (`loadAnalytics` y `loadClarity` en [`script.js`](script.js)). Sin aceptar no se
  descarga ningun script ni se instala ninguna cookie.
- **Cloudflare Web Analytics** (sin cookies) mide todas las visitas, acepten o no.
- Al cambiar cualquiera de los dos identificadores hay que actualizar tambien la tabla de
  cookies de [`/cookies/`](cookies/index.html) y los encargados de [`/privacidad/`](privacidad/index.html).
- **IndexNow**: `tools/indexnow.py` avisa a Bing y Yandex de las paginas cambiadas en cada
  publicacion (lo lanza GitHub Actions). Google no admite IndexNow. Ver [`docs/BLOG.md`](docs/BLOG.md).
  El archivo de clave de la raiz (`2510cb48…​.txt`) no se puede borrar ni renombrar.

## Pendiente

- [ ] Los formularios no crean el lead en Zoho CRM: llegan por correo (Formspree, plan
      gratuito: 50 envios/mes) y al panel interno (Supabase)
- [ ] SPF/DKIM/DMARC del dominio
