# Origen de los leads y enlaces con UTM

Cada solicitud llega con su **fuente**, **medio**, **campaña**, **contenido** y **página de entrada**: al correo (Formspree) y a la tabla `contactos` de Supabase, que lee el panel.

- Si el enlace lleva UTM, se usan.
- Si no, se deduce de la web de procedencia: Google es `google / organico`, LinkedIn `linkedin / social`, ChatGPT `chatgpt / ia`.
- Sin ninguna de las dos cosas: `directo`.

No se guarda nada en el dispositivo. El dato pasa de página a página en el enlace (`_o`) y se borra de la dirección al llegar. Si la persona recarga o vuelve otro día por su cuenta, se pierde: es el precio de no usar cookies.

## Nombres

Todo en minúsculas, sin acentos ni espacios.

| Parámetro | Valores |
| --- | --- |
| `utm_source` | `linkedin`, `google`, `email`, `whatsapp`, `partner-<nombre>`, `sortlist` |
| `utm_medium` | `social`, `perfil`, `firma`, `email`, `alianza`, `ficha`, `cpc` (anuncios) |
| `utm_campaign` | tema y mes: `fundae-2027-01` |
| `utm_content` | qué pieza: `post-1`, `boton`, `comentario` |

Nunca pongas UTM en enlaces internos de la web: `utm_*` es solo para enlaces de fuera.

## Puesta en marcha en Supabase

Las columnas nuevas se crean ejecutando `supabase/formularios.sql` en el editor SQL. Se puede ejecutar varias veces. Mientras no se ejecute, los formularios funcionan igual y el origen llega solo por correo.
