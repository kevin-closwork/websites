/* =====================================================================
   PUERTA DE LA CLASE — closwork.com/workshop/clase/
   Solo abre a quien pagó en Stripe. No necesita base de datos ni instalar nada.

   Cómo entra alguien:
   1. Paga y Stripe lo regresa aquí con ?session_id=...  → se revisa el pago y entra solo.
   2. Vuelve otro día en el mismo navegador               → entra con su cookie.
   3. Abre otro navegador o dispositivo                   → escribe el correo de su compra.

   Los navegadores autorizados se guardan en el propio pago de Stripe, en
   metadata "workshop_dispositivos". Si un cliente se queda sin lugares,
   borra ese dato en su pago y puede volver a entrar.

   Variables en Netlify (Project configuration > Environment variables):
     STRIPE_KEY            clave restringida rk_live_... (permisos en LEEME.md)
     STRIPE_PAYMENT_LINK_WORKSHOP   plink_...  (el ID del link, no la URL)
     CLASE_SECRETO         texto largo al azar, 32 caracteres o más
     MUX_PLAYBACK_ID       playback ID "signed" del video
     MUX_KEY_ID            signing key de Mux
     MUX_PRIVATE_KEY       private key de Mux, en base64 como la entrega
     META_PIXEL_ID         opcional, para medir la compra
   ===================================================================== */
import { createHmac, createPrivateKey, randomBytes, sign, timingSafeEqual } from 'node:crypto';
import { puerta, clase } from './pagina.mjs';
import { mandaConfirmacion } from './correo.mjs';

const MAX_NAVEGADORES = 4;          // celular dentro de Instagram, celular normal, computadora y uno extra
const MINUTOS_LINK_DE_PAGO = 60;    // después de esto, el link con session_id ya no abre
const RUTA = '/workshop/clase/';
const env = k => process.env[k] || '';

/* ---------- Stripe ---------- */
async function stripe(ruta, cuerpo) {
  const r = await fetch('https://api.stripe.com/v1/' + ruta, {
    method: cuerpo ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + env('STRIPE_KEY'), ...(cuerpo && { 'Content-Type': 'application/x-www-form-urlencoded' }) },
    body: cuerpo && new URLSearchParams(cuerpo).toString()
  });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(j.error?.message || 'Stripe'), { status: r.status });
  return j;
}
const EXP = 'payment_intent.latest_charge';
const cargoVigente = pago => { const c = pago?.latest_charge; return !!c && c.paid && !c.refunded && !c.disputed; };
const sesionVale = s => s.payment_status === 'paid' && s.payment_link === env('STRIPE_PAYMENT_LINK_WORKSHOP') && cargoVigente(s.payment_intent);
const navegadores = pago => (pago.metadata?.workshop_dispositivos || '').split(',').filter(Boolean);
const correoSesion = s => String(s?.customer_details?.email || s?.customer_email || '').trim();
const nombreSesion = s => String(s?.customer_details?.name || '').trim();

async function confirmaCompra(pago, correo, nombre) {
  if (!correo || (pago.metadata?.workshop_correo || '') === 'enviado') return;
  try {
    if (await mandaConfirmacion(correo, nombre)) {
      await stripe('payment_intents/' + pago.id, { 'metadata[workshop_correo]': 'enviado' });
      pago.metadata = { ...(pago.metadata || {}), workshop_correo: 'enviado' };
    }
  } catch (e) { console.error(e); }
}

/* ---------- Cookie firmada ---------- */
const firma = t => createHmac('sha256', env('CLASE_SECRETO')).update(t).digest('base64url');
const hazCookie = (pago, nav) => { const t = pago + '.' + nav; return 'cw_clase=' + t + '.' + firma(t) + '; Path=/workshop/clase; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax'; };
function leeCookie(req) {
  const m = /(?:^|;\s*)cw_clase=(pi_\w+)\.([a-f0-9]{12})\.([\w-]+)/.exec(req.headers.get('cookie') || '');
  if (!m) return null;
  const a = Buffer.from(m[3]), b = Buffer.from(firma(m[1] + '.' + m[2]));
  return a.length === b.length && timingSafeEqual(a, b) ? { pago: m[1], nav: m[2] } : null;
}

/* ---------- Video de Mux. Un playback ID público no acepta token: Mux responde 400.
   El firmado sí lo exige, y ese enlace caduca en 6 horas. ---------- */
async function videoUrl() {
  const id = env('MUX_PLAYBACK_ID');
  const publico = await fetch('https://stream.mux.com/' + id + '/metadata.json').then(r => r.ok).catch(() => false);
  if (publico) return 'https://player.mux.com/' + id;
  const kid = env('MUX_KEY_ID');
  const llave = createPrivateKey(Buffer.from(env('MUX_PRIVATE_KEY'), 'base64').toString('utf8'));
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const token = aud => {
    const t = b64({ alg: 'RS256', typ: 'JWT', kid }) + '.' + b64({ sub: id, aud, kid, exp: Math.floor(Date.now() / 1000) + 6 * 3600 });
    return t + '.' + sign('RSA-SHA256', Buffer.from(t), llave).toString('base64url');
  };
  return `https://player.mux.com/${id}?playback-token=${token('v')}&thumbnail-token=${token('t')}&storyboard-token=${token('s')}`;
}

/* ---------- Respuestas ---------- */
const html = (cuerpo, status = 200) => new Response(cuerpo, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } });
const muestraClase = async pago => html(clase({ video: await videoUrl(), pixel: env('META_PIXEL_ID').replace(/\D/g, ''), pago }));

async function autoriza(pago, compra) {
  const lista = navegadores(pago);
  if (lista.length >= MAX_NAVEGADORES) return html(puerta('Este acceso ya se abrió en ' + MAX_NAVEGADORES + ' navegadores. Escribe a kevin@closwork.com desde el correo de tu compra y lo reiniciamos.'), 403);
  const nav = randomBytes(6).toString('hex');
  await stripe('payment_intents/' + pago.id, { 'metadata[workshop_dispositivos]': [...lista, nav].join(',') });
  return new Response(null, { status: 303, headers: { Location: RUTA + (compra ? '?compra=1' : ''), 'Set-Cookie': hazCookie(pago.id, nav), 'Cache-Control': 'private, no-store' } });
}

export default async req => {
  try {
    const url = new URL(req.url);

    // Sin configurar no se abre a nadie
    if (!env('STRIPE_KEY') || !env('STRIPE_PAYMENT_LINK_WORKSHOP') || env('CLASE_SECRETO').length < 32) throw new Error('Faltan variables de entorno');

    // A. Escribió el correo de su compra
    if (req.method === 'POST') {
      const correo = String((await req.formData()).get('correo') || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return html(puerta('Revisa el correo. Parece incompleto.'), 400);
      for (const c of new Set([correo, correo.toLowerCase()])) {
        const q = new URLSearchParams({ 'customer_details[email]': c, payment_link: env('STRIPE_PAYMENT_LINK_WORKSHOP'), status: 'complete', limit: '20', 'expand[]': 'data.' + EXP });
        const sesiones = (await stripe('checkout/sessions?' + q)).data.filter(sesionVale);
        const buenas = sesiones.map(s => s.payment_intent);
        if (buenas.length) {
          const sesion = sesiones.find(s => navegadores(s.payment_intent).length < MAX_NAVEGADORES) || sesiones[0];
          await confirmaCompra(sesion.payment_intent, correoSesion(sesion) || correo, nombreSesion(sesion));
          return await autoriza(sesion.payment_intent, false);
        }
      }
      return html(puerta('No encontramos una compra activa con ese correo. Usa el mismo que pusiste al pagar.'), 403);
    }

    // B. Ya había entrado en este navegador
    const ck = leeCookie(req);
    if (ck) {
      let pago;
      try { pago = await stripe('payment_intents/' + ck.pago + '?expand[]=latest_charge'); }
      catch (e) { console.error(e); return await muestraClase(ck.pago); }   // si Stripe falla, no dejamos fuera a quien ya pagó
      if (cargoVigente(pago) && navegadores(pago).includes(ck.nav)) return await muestraClase(ck.pago);
    }

    // C. Viene de pagar
    const sid = url.searchParams.get('session_id') || '';
    if (/^cs_\w+$/.test(sid)) {
      const s = await stripe('checkout/sessions/' + sid + '?expand[]=' + EXP).catch(e => { if (e.status === 404) return null; throw e; });
      if (s && sesionVale(s)) {
        const minutos = (Date.now() / 1000 - s.payment_intent.latest_charge.created) / 60;
        if (minutos <= MINUTOS_LINK_DE_PAGO) {
          await confirmaCompra(s.payment_intent, correoSesion(s), nombreSesion(s));
          return await autoriza(s.payment_intent, true);
        }
        return html(puerta('Este enlace ya se venció. Entra con el correo de tu compra.'), 403);
      }
    }

    // D. Llegó con el link pelón
    return html(puerta(''), ck ? 403 : 200);
  } catch (e) {
    console.error(e);
    return html(puerta('No pudimos revisar tu compra en este momento. Intenta de nuevo o escribe a kevin@closwork.com.'), 500);
  }
};

export const config = {
  path: ['/workshop/clase', '/workshop/clase/*'],
  method: ['GET', 'POST'],
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
