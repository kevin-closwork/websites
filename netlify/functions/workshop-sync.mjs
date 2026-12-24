/* Recupera compras que Stripe no regresó a la clase y deja el link
   de pago apuntando a /workshop/clase/?session_id=... */
import { timingSafeEqual } from 'node:crypto';
import { mandaConfirmacion } from './clase/correo.mjs';

const env = k => process.env[k] || '';
const DESTINO = 'https://closwork.com/workshop/clase/?session_id={CHECKOUT_SESSION_ID}';
const EXP = 'data.payment_intent.latest_charge';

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

const cargoVigente = pago => { const c = pago?.latest_charge; return !!c && c.paid && !c.refunded && !c.disputed; };
const sesionVale = s => s.payment_status === 'paid' && s.payment_link === env('STRIPE_PAYMENT_LINK_WORKSHOP') && cargoVigente(s.payment_intent);
const correoSesion = s => String(s?.customer_details?.email || s?.customer_email || '').trim();
const nombreSesion = s => String(s?.customer_details?.name || '').trim();

function secretoOk(req) {
  const dado = Buffer.from(req.headers.get('x-clase-secreto') || '');
  const real = Buffer.from(env('CLASE_SECRETO'));
  return dado.length === real.length && real.length >= 32 && timingSafeEqual(dado, real);
}

export default async req => {
  if (req.method !== 'POST') return new Response('Método no permitido', { status: 405 });
  if (!secretoOk(req)) return new Response('No autorizado', { status: 401 });
  if (!env('STRIPE_KEY') || !env('STRIPE_PAYMENT_LINK_WORKSHOP')) return Response.json({ error: 'Faltan variables de Stripe' }, { status: 500 });

  const linkId = env('STRIPE_PAYMENT_LINK_WORKSHOP');
  let redirect = 'sin_cambio';
  try {
    const link = await stripe('payment_links/' + linkId);
    const actual = link.after_completion?.redirect?.url || '';
    if (link.after_completion?.type === 'redirect' && actual.includes('/workshop/clase/') && actual.includes('{CHECKOUT_SESSION_ID}')) {
      redirect = 'ya_estaba';
    } else {
      await stripe('payment_links/' + linkId, {
        'after_completion[type]': 'redirect',
        'after_completion[redirect][url]': DESTINO
      });
      redirect = 'actualizado';
    }
  } catch (e) {
    redirect = e.message || 'no_se_pudo_actualizar';
  }

  const q = new URLSearchParams({ payment_link: linkId, status: 'complete', limit: '20', 'expand[]': EXP });
  const sesiones = (await stripe('checkout/sessions?' + q)).data.filter(sesionVale);
  let enviados = 0, ya = 0, fallidos = 0;
  for (const s of sesiones) {
    const pago = s.payment_intent;
    if ((pago.metadata?.workshop_correo || '') === 'enviado') { ya++; continue; }
    const correo = correoSesion(s);
    if (!correo) { fallidos++; continue; }
    if (await mandaConfirmacion(correo, nombreSesion(s))) {
      await stripe('payment_intents/' + pago.id, { 'metadata[workshop_correo]': 'enviado' });
      enviados++;
    } else fallidos++;
  }

  return Response.json({ redirect, compras: sesiones.length, enviados, ya, fallidos });
};

export const config = { path: '/api/workshop-sync', method: 'POST' };
