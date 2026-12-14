const FROM = "Closwork <notificaciones@support.closwork.com>";
const TEAM = ["kevin@closwork.com", "brenda.eguren@closwork.com", "martin@closwork.com"];
const STAGES = [
  "Iniciando con sistema",
  "Sistema de leads implementado",
  "Sistema de generación de leads grande",
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

function firstName(nombre) {
  return nombre.trim().split(/\s+/)[0] || "";
}

function confirmationHtml(nombre) {
  const name = escapeHtml(firstName(nombre));
  const hello = name ? `Hola, ${name}.` : "Hola.";
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Recibimos tu caso</title></head>
<body style="margin:0;padding:0;background:#ECECEC;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ECECEC;">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:560px;background:#ffffff;border-radius:28px;">
      <tr><td style="padding:36px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#000000;">
        <p style="margin:0 0 10px;font-size:16px;line-height:1.4;font-weight:500;">${hello}</p>
        <h1 style="margin:0 0 16px;font-size:32px;line-height:1.1;letter-spacing:-0.03em;font-weight:300;">Recibimos tu caso.</h1>
        <p style="margin:0;font-size:18px;line-height:1.5;">Lo vamos a leer y te escribimos para ver cómo integrar closers en tu empresa.</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

async function sendEmail(apiKey, payload) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const detail = await res.text();
    console.error("Resend error", res.status, detail);
    return false;
  }
  return true;
}

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return json(405, { error: "Método no permitido" });
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "JSON inválido" });
  }

  const nombre = String(data.nombre || "").trim();
  const email = String(data.email || "").trim();
  const telefono = String(data.telefono || "").trim();
  const etapa = String(data.etapa || "").trim();
  const caso = String(data.caso || "").trim();

  if (!nombre || nombre.length > 120) return json(400, { error: "Nombre inválido" });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return json(400, { error: "Correo inválido" });
  }
  if (!telefono || telefono.length > 40) return json(400, { error: "WhatsApp inválido" });
  if (!STAGES.includes(etapa)) return json(400, { error: "Etapa inválida" });
  if (!caso || caso.length > 2000) return json(400, { error: "Cuéntanos tu caso" });

  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  if (!apiKey) return json(500, { error: "RESEND_API_KEY no configurada" });

  const when = new Intl.DateTimeFormat("es-MX", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Mexico_City",
  }).format(new Date());

  const noticeOk = await sendEmail(apiKey, {
    from: FROM,
    to: TEAM,
    reply_to: email,
    subject: `Caso para integrar closers: ${nombre}`,
    html: `
      <p>Alguien contó su caso después del workshop de Closwork.</p>
      <ul>
        <li><strong>Nombre:</strong> ${escapeHtml(nombre)}</li>
        <li><strong>Correo:</strong> ${escapeHtml(email)}</li>
        <li><strong>WhatsApp:</strong> ${escapeHtml(telefono)}</li>
        <li><strong>Etapa:</strong> ${escapeHtml(etapa)}</li>
        <li><strong>Caso:</strong> ${escapeHtml(caso).replace(/\n/g, "<br>")}</li>
        <li><strong>Fecha:</strong> ${escapeHtml(when)}</li>
      </ul>
    `,
    text: [
      "Alguien contó su caso después del workshop de Closwork.",
      "",
      "Nombre: " + nombre,
      "Correo: " + email,
      "WhatsApp: " + telefono,
      "Etapa: " + etapa,
      "Caso: " + caso,
      "Fecha: " + when,
    ].join("\n"),
  });
  if (!noticeOk) return json(502, { error: "No se pudo enviar el aviso" });

  const confirmationOk = await sendEmail(apiKey, {
    from: FROM,
    to: [email],
    reply_to: "kevin@closwork.com",
    subject: "Recibimos tu caso",
    html: confirmationHtml(nombre),
    text: `${firstName(nombre) ? "Hola, " + firstName(nombre) + "." : "Hola."}\n\nRecibimos tu caso. Lo vamos a leer y te escribimos para ver cómo integrar closers en tu empresa.\n\nCloswork`,
  });
  if (!confirmationOk) return json(502, { error: "No se pudo enviar la confirmación" });

  return json(200, { ok: true });
};
