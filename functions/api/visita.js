// POST /api/visita: una página vista del contador propio (ver script.js).
// Responde al momento y la pasa en segundo plano al CRM, que la suma por día. La
// dirección del CRM sale del secreto CRM_ENTRADA; sin él, no se cuenta nada.

const ROBOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|inspection|monitor|curl|wget|python|axios|node-fetch|go-http/i;

const vacio = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });

export async function onRequestVisita({ request, env, context }) {
  if (request.method !== "POST") return new Response(null, { status: 405 });

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).hostname !== "integracioncrm.com") return vacio();
    } catch {
      return vacio();
    }
  }

  const ua = request.headers.get("user-agent") || "";
  if (!ua || ROBOTS.test(ua)) return vacio();
  if (Number(request.headers.get("content-length") || 0) > 2000) return vacio();

  let input;
  try {
    input = await request.json();
  } catch {
    return vacio();
  }

  const pagina = String(input.pagina || "").slice(0, 200);
  if (!pagina.startsWith("/")) return vacio();

  const corto = (v) => String(v || "").slice(0, 120);
  const datos = {
    pagina,
    referente: corto(input.referente).replace(/[^a-z0-9.-]/gi, ""),
    nueva: input.nueva === true,
    fuente: corto(input.fuente),
    medio: corto(input.medio),
    campana: corto(input.campana),
    pais: request.cf?.country || ""
  };

  if (env.CRM_ENTRADA) {
    context.waitUntil(
      fetch(new URL("/api/visita", env.CRM_ENTRADA), {
        method: "POST",
        // El CRM sabe de qué web es por Origin y el tipo de dispositivo por el
        // navegador. La IP no se le pasa.
        headers: { "content-type": "text/plain", origin: "https://integracioncrm.com", "user-agent": ua },
        body: JSON.stringify(datos),
        signal: AbortSignal.timeout(10000)
      })
        .then((r) => { if (!r.ok) console.error("visita", r.status); })
        .catch((e) => console.error("visita", e?.name))
    );
  }
  return vacio();
}
