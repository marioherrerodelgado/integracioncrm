---
titulo: Claude con Zoho Books, Desk y Projects: qué puede hacer además del CRM
titulo_seo: Claude con Zoho: Books, Desk y Projects | IntegraciónCRM
descripcion: Claude con Zoho no se queda en el CRM: hay conectores oficiales para Books, Desk y Projects. Qué puede hacer cada uno, qué pedirle y qué no dejarle hacer solo.
resumen: Zoho tiene conectores oficiales para usar Claude con la facturación, los tickets y los proyectos. Qué hace cada uno, nueve peticiones para probar y dónde poner el freno.
categoria: Integraciones
fecha: 2026-12-29
relacionados: /integraciones/zoho-claude-chatgpt/, /servicios/integrar-chatgpt-claude/, /servicios/curso-claude/, /servicios/zoho-books/
pregunta: ¿Se puede conectar Claude con Zoho Books?
respuesta: Sí. Zoho publica un conector oficial para Zoho Books en el directorio de Claude, con dirección europea. Permite consultar facturas y contactos, y también crear, modificar y borrar algunos registros.
pregunta: ¿Cuánto cuesta usar Claude con Zoho?
respuesta: Zoho indica en sus preguntas frecuentes que su servicio MCP es gratuito por ahora y que avisará antes de cobrar. Cada consulta gasta los límites de API normales de la aplicación. El plan de Claude y las licencias de Zoho se pagan aparte.
pregunta: ¿Claude puede trabajar con varias aplicaciones de Zoho a la vez?
respuesta: Sí. Puedes conectar varios conectores oficiales o crear en Zoho MCP un servidor propio que junte herramientas de varias aplicaciones. Para empezar, es más fácil de controlar una sola aplicación en modo consulta.
pregunta: ¿Anthropic entrena a Claude con mis datos de Zoho?
respuesta: En los productos comerciales, como los planes de equipo o la API, Anthropic dice que por defecto no usa las conversaciones para entrenar. En los planes personales depende de tu configuración. Revísalo antes de usar datos de clientes.
---
Casi todo lo que se escribe sobre Claude con Zoho habla del CRM. Pero Zoho también publica **conectores oficiales para Books, Desk y Projects**: facturación, soporte y proyectos. Puedes preguntar qué facturas están vencidas, qué tickets llevan días parados o qué tareas se retrasan, sin abrir tres programas.

También pueden crear, cambiar y borrar cosas. Por eso este artículo dedica tanto espacio a qué pedirles como a qué no dejarles hacer solos.

> Si lo que buscas es el CRM, con sus servidores, permisos y pasos, está en [conectar Zoho CRM con Claude y ChatGPT](/integraciones/zoho-claude-chatgpt/).

## Qué conectores hay

Los tres figuran en el directorio de Claude como creados por Zoho y tienen una dirección para cuentas europeas. Es información de sus fichas públicas, no una prueba nuestra de rendimiento.

| Conector | Herramientas | Qué cubre |
| --- | --- | --- |
| [Zoho Books](https://claude.com/marketplace/connectors/zoho-books) | 49 | Facturas, contactos, pedidos de venta y de compra |
| [Zoho Desk](https://claude.com/marketplace/connectors/zoho-desk) | 41 | Tickets, respuestas, contactos y artículos de ayuda |
| [Zoho Projects](https://claude.com/marketplace/connectors/zoho-projects) | 30 | Proyectos, listas de tareas, tareas y fases |

En el directorio aparecen además Zoho CRM, Bigin, Analytics y Show, entre otros. Para el resto está **Zoho MCP**, donde montas tu propio servidor eligiendo herramientas: su [lista de servicios compatibles](https://www.zoho.com/mcp/services/zoho-services.html) incluye Campaigns, Inventory, People, Recruit, Sign o Creator. MCP es el estándar que permite a un asistente de IA usar otros programas.

## Nueve peticiones para probar

Empieza por las de consulta. No cambian nada, y enseguida ves si tus datos están en condiciones.

### Con Zoho Books

1. «¿Qué facturas llevan más de 30 días vencidas? Ordénalas por importe e indica el cliente.»
2. «¿Cuánto nos debe este cliente en total y desde cuándo?»
3. «Prepara un correo amable para reclamar esta factura. No lo envíes.»

### Con Zoho Desk

4. «Resume los tickets abiertos de este cliente antes de mi llamada de las doce.»
5. «¿Qué tickets llevan más de tres días sin respuesta y de quién son?»
6. «Propón una respuesta para este ticket y dime en qué artículo de ayuda te basas.»

### Con Zoho Projects

7. «¿Qué tareas vencen esta semana y no han empezado?»
8. «Resume en cinco líneas cómo va este proyecto para enviárselo a dirección.»
9. «Convierte esta acta en tareas, con responsable y fecha. Enséñamelas antes de crearlas.»

La diferencia entre una buena petición y una mala suele estar en el final: «no lo envíes», «enséñamelas antes», «dime en qué te basas».

## Lo que no le dejaríamos hacer solo

Los conectores incluyen acciones que se notan fuera de la pantalla. Entre las de Desk están enviar una respuesta y borrar un ticket. Entre las de Books, borrar registros.

- **Emitir o corregir facturas.** Una factura emitida se rectifica, no se borra. Si te afecta, mira antes las [fechas de Verifactu](/blog/verifactu-fechas-que-hacer/).
- **Contestar a clientes.** Que prepare el borrador y lo envíe una persona.
- **Borrar o cambiar en bloque.** Pide siempre la lista antes.
- **Dar por buena una cifra** para impuestos o para el banco sin comprobarla en Books.

Claude pide aprobación antes de usar herramientas, y existe la opción de permitirlas siempre. Anthropic recomienda [reservarla para herramientas de confianza](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) y desactivar las que no necesites. Avisa también de que el modo de investigación puede usar herramientas sin pedir más permiso: ahí, desactiva las que escriben.

## Cómo conectarlo

El orden importa más que los clics:

1. **Elige una aplicación y una persona.** La que más tiempo pierde buscando datos.
2. **Revisa qué ve esa persona en Zoho.** Zoho explica que los agentes actúan con los [permisos del usuario](https://www.zoho.com/es-xl/mcp/). Si hoy ve de más, Claude también.
3. **Añade el conector.** Según la [ayuda de Zoho Books](https://www.zoho.com/es-mx/books/help/mcp/zoho-books-mcp.html), en Claude se entra en Customize, Connectors, Browse connectors, se busca la aplicación y se elige la región de la cuenta. Para una cuenta en zoho.eu, la europea.
4. **Desactiva lo que escribe y lo que borra.** Al menos las dos primeras semanas.
5. **Compara las respuestas** con un informe de Zoho. Ahí salen los datos mal rellenados.

En un plan de equipo de Claude, los conectores propios los añade un propietario y después cada persona entra con su usuario.

## ¿Conector oficial o servidor propio?

| Si necesitas… | Mejor |
| --- | --- |
| Consultar una sola aplicación | El conector oficial |
| Cruzar varias, como CRM y Books | Varios conectores o un servidor propio |
| Una acción que el conector no trae | Un servidor propio en Zoho MCP |
| Dar a cada equipo solo unas pocas herramientas | Un servidor propio por equipo |

Con un servidor propio, menos es más. Zoho aconseja en sus [preguntas frecuentes](https://help.zoho.com/portal/en/kb/mcp/help-support/articles/zoho-mcp-faq) rondar las 100 herramientas para que funcione mejor y no pasar de 300.

Y si la tarea se repite igual cada día, no necesitas preguntarla: necesitas una [automatización con Make o n8n](/integraciones/zoho-make-n8n/), que se ejecuta sin nadie delante.

## Los datos de tus clientes

Al consultar una factura o un ticket, esos datos pasan por otro proveedor. Antes de usar datos reales:

- Mira qué plan tienes. En los comerciales, Anthropic indica que [por defecto no entrena con tus conversaciones](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training). En los personales [depende de tu configuración](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training).
- Evita que cada uno use su cuenta personal con datos de la empresa.
- Consulta con quien lleve vuestra protección de datos si hay que reflejarlo en vuestra documentación.

## Por dónde empezar

Si facturas con Zoho, por las facturas vencidas: es una pregunta clara y la respuesta se comprueba en un minuto. Si tu problema está en soporte, por los tickets sin contestar.

Una aplicación, una persona, solo consulta y dos semanas. Si al terminar nadie lo echa de menos, tampoco pasa nada: te has ahorrado un proyecto.

¿Prefieres que lo montemos nosotros? [Integramos Claude o ChatGPT](/servicios/integrar-chatgpt-claude/) con lo que ya usáis y damos un [curso de Claude para empresas](/servicios/curso-claude/). También puedes [reservar una reunión](/reservar-reunion/).

[[auditoria]]
