---
titulo: De dónde viene cada lead: UTM y CRM sin perder el dato
titulo_seo: UTM y CRM: de dónde viene cada lead | IntegraciónCRM
descripcion: Cómo guardar el origen de cada lead en el CRM con UTM y campos ocultos: nombres, enlaces de ejemplo, errores habituales y qué informe mirar cada mes.
resumen: Google Analytics te dice de dónde vienen las visitas. El CRM te dice cuáles compraron. Lo útil es unir las dos cosas, y es más sencillo de lo que parece.
categoria: Automatización
fecha: 2026-12-23
relacionados: /integraciones/zoho-wordpress/, /servicios/datos-reporting-crm/, /integraciones/zoho-google-ads/
pregunta: ¿Qué es un enlace con UTM?
respuesta: Un enlace normal con unas etiquetas al final que dicen de dónde viene quien hace clic: la fuente, el medio y la campaña. No cambia la página que se abre.
pregunta: ¿Se puede guardar el origen del lead sin cookies?
respuesta: Sí, dentro de la misma visita. El dato puede pasar de una página a otra en el propio enlace. Lo que no se puede, sin guardar nada, es reconocer a quien vuelve una semana después.
pregunta: ¿Hay que poner UTM en los enlaces internos de la web?
respuesta: No. Si los pones, borras el origen real: una visita de Google pasa a parecer que viene de tu propio banner.
---
«¿Qué nos funciona, LinkedIn o Google?» Casi todas las empresas responden con una intuición. El dato existe, pero se pierde entre el clic y el CRM.

## Dónde se pierde

Alguien ve tu publicación en LinkedIn, entra en un artículo, pasa a la página de servicios y rellena el formulario. Al CRM llega un nombre, un correo y «Origen: web».

Tres meses después esa persona compra. Y nadie sabe que vino de LinkedIn.

## La solución, en tres piezas

1. **Enlaces etiquetados** en todo lo que publicas fuera.
2. **Campos ocultos** en el formulario, que recogen esas etiquetas.
3. **Campos en el CRM** donde se guardan, y que no se pierden al convertir el lead en cliente.

La tercera es la que más se olvida. Si el origen se queda en el lead y no pasa a la oportunidad, sabrás cuántos contactos trae cada canal, pero no cuánto factura.

## Cómo se escribe un UTM

`https://tuweb.com/pagina/?utm_source=linkedin&utm_medium=social&utm_campaign=matricula-2027-01`

| Etiqueta | Responde a | Ejemplo |
| --- | --- | --- |
| `utm_source` | ¿Desde qué sitio? | linkedin, google, newsletter |
| `utm_medium` | ¿Qué tipo de canal? | social, email, cpc |
| `utm_campaign` | ¿Qué acción concreta? | matricula-2027-01 |
| `utm_content` | ¿Qué pieza? | post-1, boton-final |

Pon la norma por escrito y repártela: **todo en minúsculas, sin acentos y sin espacios**. «LinkedIn», «linkedin» y «Linked In» son tres canales distintos para cualquier informe.

## Lo que hacemos en nuestra web

Nos lo aplicamos. Nuestros formularios guardan la fuente, el medio, la campaña y la página por la que se entró. Si no hay UTM, se deduce de la web de procedencia: quien llega desde Google queda como orgánico.

No usamos cookies para esto. El dato pasa de una página a otra en el enlace y se borra de la barra de direcciones al llegar. Tiene un límite, y es honesto decirlo: quien vuelve otro día escribiendo la dirección aparece como directo.

Aunque no uses cookies, **cuéntalo en tu política de privacidad**. Es un dato que se guarda junto al nombre de una persona.

## Cinco errores que lo estropean

- **UTM en enlaces internos.** Borran el origen real.
- **Formularios que redirigen** y pierden las etiquetas por el camino.
- **Dejar que el comercial elija el origen** en un desplegable. Acabará en «Otros».
- **No distinguir quién dice qué.** Guarda aparte lo que detecta la web y lo que contesta el cliente a «¿cómo nos has conocido?». A veces no coinciden, y las dos respuestas son útiles.
- **Olvidar el teléfono y las recomendaciones.** No llevan UTM: hay que apuntarlas a mano.

## El informe que sí merece la pena

Uno al mes, con una fila por fuente:

| Fuente | Contactos | Reuniones | Ventas | Importe |
| --- | --- | --- | --- | --- |

Con pocos datos, no saques conclusiones deprisa. Cuatro contactos no son una tendencia. Pero si un canal trae muchos contactos y ninguna reunión en seis meses, ya sabes de dónde quitar horas.

En Zoho CRM se hace con campos ocultos en el formulario web y un informe agrupado. Lo explicamos en [WordPress con Zoho CRM](/integraciones/zoho-wordpress/) y en [datos e informes](/servicios/datos-reporting-crm/).

[[auditoria]]
