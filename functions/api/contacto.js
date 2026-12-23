const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });

const clean = (value, max = 1000) =>
  String(value || "")
    .replace(/[<>]/g, "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);

// Guarda la solicitud en Supabase llamando a la función registrar_contacto
// (supabase/formularios.sql) con la clave publishable, que es pública: no hace
// falta ningún secreto en Cloudflare, así que nada se pierde al publicar.
const rpc = (env, body) =>
  fetch(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/rpc/registrar_contacto`, {
    method: "POST",
    headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, "content-type": "application/json" },
    body: JSON.stringify(body)
  });

const saveToSupabase = async (data, env) => {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) return false;

  const response = await rpc(env, { datos: { ...data, consentimiento: "si" } });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("Supabase registrar_contacto failed", response.status, detail.slice(0, 300));
    throw new Error("Supabase insert failed");
  }

  return true;
};

const PANEL = "https://panel.integracioncrm.com";

// GET /api/contacto/estado: comprueba, sin guardar nada, que la web puede escribir
// en Supabase (URL, clave y función correctas). Lo usan la vigilancia y el panel.
export async function onRequestEstado({ env }) {
  const headers = { "access-control-allow-origin": PANEL };
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
    return new Response(JSON.stringify({ ok: false, error: "Falta la configuración de Supabase" }), {
      status: 503,
      headers: { ...headers, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  }
  let ok = false;
  let error = "";
  try {
    // Un envío vacío debe rechazarse por la validación de la función: eso prueba
    // que la función existe y que la clave es válida, sin insertar ninguna fila.
    const response = await rpc(env, { datos: {} });
    const body = await response.text();
    ok = response.status === 400 && body.includes("Revisa los campos obligatorios");
    if (!ok) error = `Supabase responde ${response.status}: ${body.slice(0, 160)}`;
  } catch (e) {
    error = e?.message || "Sin respuesta de Supabase";
  }
  return new Response(JSON.stringify(ok ? { ok: true } : { ok: false, error }), {
    status: ok ? 200 : 503,
    headers: { ...headers, "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const hostname = new URL(origin).hostname;
      const allowed = hostname === "integracioncrm.com" || hostname === "www.integracioncrm.com" || hostname === "integracioncrm.pages.dev" || hostname.endsWith(".integracioncrm.pages.dev");
      if (!allowed) return json({ ok: false, error: "Origen no permitido" }, 403);
    } catch {
      return json({ ok: false, error: "Origen no permitido" }, 403);
    }
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12000) return json({ ok: false, error: "Solicitud demasiado grande" }, 413);

  let input;
  try {
    const contentType = request.headers.get("content-type") || "";
    input = contentType.includes("application/json")
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: "Formato no válido" }, 400);
  }

  // Honeypots: _gotcha (el de Formspree, que usan los formularios) y website (antiguo)
  if (input._gotcha || input.website) return json({ ok: true });
  if (!input.consentimiento) return json({ ok: false, error: "Falta el consentimiento" }, 400);

  const data = {
    // Otra web que envía sus solicitudes a este panel. Vacío: integracioncrm.com
    marca: clean(input.marca, 60),
    tipo: clean(input.tipo, 100),
    nombre: clean(input.nombre, 120),
    email: clean(input.email, 180),
    telefono: clean(input.telefono, 50),
    empresa: clean(input.empresa, 150),
    crm: clean(input.crm, 100),
    objetivo: clean(input.objetivo || (input.tipo_centro ? `Tipo de centro: ${input.tipo_centro}` : ""), 2500),
    plataforma: clean(input.plataforma, 80),
    fecha: clean(input.fecha, 30),
    hora: clean(input.hora, 20),
    pagina: clean(input.pagina, 200) || null,
    // Origen de la visita (UTM o web de procedencia). Ver docs/UTM.md
    fuente: clean(input.fuente, 60),
    medio: clean(input.medio, 60),
    campana: clean(input.campana, 60),
    contenido: clean(input.contenido, 60),
    entrada: clean(input.entrada, 60)
  };

  if (!data.nombre || !data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, error: "Revisa los campos obligatorios" }, 400);
  }

  const hasSupabase = Boolean(env.SUPABASE_URL && env.SUPABASE_PUBLISHABLE_KEY);
  if (!hasSupabase && !env.EMAIL) return json({ ok: false, error: "Destino pendiente de configurar" }, 503);

  const rows = Object.entries(data)
    .filter(([, value]) => value)
    .map(([key, value]) => `<tr><th style="padding:8px;text-align:left;vertical-align:top">${escapeHtml(key)}</th><td style="padding:8px">${escapeHtml(value)}</td></tr>`)
    .join("");

  try {
    const stored = await saveToSupabase(data, env);
    let messageId;
    let notified = false;

    if (env.EMAIL) {
      try {
        const result = await env.EMAIL.send({
          to: "info@integracioncrm.com",
          from: "formularios@integracioncrm.com",
          replyTo: data.email,
          subject: `${data.marca ? `[${data.marca}] ` : ""}${data.tipo || "Nueva solicitud web"} — ${data.nombre}`,
          text: Object.entries(data).filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`).join("\n"),
          html: `<h2>Nueva solicitud desde ${escapeHtml(data.marca || "integracioncrm.com")}</h2><table>${rows}</table>`
        });
        messageId = result.messageId;
        notified = true;
      } catch (error) {
        console.error("Contact form email failed", error?.code || error?.message || "unknown");
      }
    }

    return json({ ok: true, stored, notified, messageId });
  } catch (error) {
    console.error("Contact form delivery failed", error?.code || error?.message || "unknown");
    return json({ ok: false, error: "No se pudo enviar el mensaje" }, 503);
  }
}

export function onRequestGet() {
  return json({ ok: false, error: "Método no permitido" }, 405);
}
