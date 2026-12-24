const FROM = 'Closwork <notificaciones@support.closwork.com>';
const CLASS_URL = 'https://closwork.com/workshop/clase/';
const LOGO_URL = 'https://closwork.com/webinar/assets/logo-email-white.png';

const escapeHtml = value => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const firstName = nombre => String(nombre || '').trim().split(/\s+/)[0] || '';

function htmlCompra(nombre, correo) {
  const name = escapeHtml(firstName(nombre));
  const hello = name ? `Hola, ${name}.` : 'Hola.';
  const mail = escapeHtml(correo);
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tu compra del workshop está confirmada</title>
<style>
@media only screen and (max-width:600px){
  .card{width:100%!important;max-width:100%!important;}
  .pad{padding-left:22px!important;padding-right:22px!important;}
  .title{font-size:30px!important;}
}
</style>
</head>
<body style="margin:0;padding:0;background:#ECECEC;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">Tu workshop ya está listo. Entra con este correo.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ECECEC;margin:0;padding:0;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" class="card" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:560px;background:#ffffff;border-radius:28px;overflow:hidden;">
        <tr>
          <td class="pad" style="background:#000000;padding:28px 36px;">
            <img src="${LOGO_URL}" width="162" height="28" alt="Closwork" style="display:block;border:0;outline:none;text-decoration:none;width:162px;height:28px;">
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:36px 36px 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
            <span style="display:inline-block;border:1.5px solid #000000;border-radius:999px;padding:6px 14px;font-size:12px;line-height:16px;font-weight:500;letter-spacing:0.08em;color:#000000;">WORKSHOP</span>
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:22px 36px 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#000000;">
            <p style="margin:0 0 10px;font-size:16px;line-height:1.4;font-weight:500;">${hello}</p>
            <h1 class="title" style="margin:0;font-size:36px;line-height:1.08;letter-spacing:-0.03em;font-weight:300;">Tu compra está <b style="font-weight:700">confirmada.</b></h1>
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:18px 36px 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:18px;line-height:1.5;font-weight:400;color:#1A1A1A;">
            Ya puedes ver la clase y abrir el cuaderno. Para volver otro día, entra con ${mail}.
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:22px 36px 8px;">
            <a href="${CLASS_URL}" style="display:inline-block;background:#000000;color:#ffffff;text-decoration:none;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;font-weight:700;line-height:52px;padding:0 26px;border-radius:999px;">Ver el workshop</a>
          </td>
        </tr>
        <tr>
          <td class="pad" style="padding:8px 36px 32px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5;color:#6B6B6B;">
            Closwork · <a href="https://closwork.com" style="color:#6B6B6B;text-decoration:underline;">closwork.com</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function textCompra(nombre, correo) {
  const name = firstName(nombre);
  const hello = name ? `Hola, ${name}.` : 'Hola.';
  return [
    hello,
    '',
    'Tu compra está confirmada.',
    '',
    'Ya puedes ver la clase y abrir el cuaderno. Para volver otro día, entra con ' + correo + '.',
    '',
    CLASS_URL,
    '',
    'Closwork',
  ].join('\n');
}

async function sendEmail(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return false;
  }
  return true;
}

export async function mandaConfirmacion(correo, nombre) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey || !correo) return false;
  return sendEmail(apiKey, {
    from: FROM,
    to: [correo],
    reply_to: 'kevin@closwork.com',
    subject: 'Tu compra del workshop está confirmada',
    html: htmlCompra(nombre, correo),
    text: textCompra(nombre, correo),
  });
}
