/* Las dos pantallas de /workshop/clase/. Viven dentro de la función para que nadie
   pueda abrirlas con el link directo. Edita aquí los textos. */
const PUERTA = String.raw`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Entra a tu workshop | Closwork</title>
<link rel="icon" type="image/svg+xml" href="/webinar/favicon.svg">
<style>
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Light.otf) format('opentype');font-weight:300;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Regular.otf) format('opentype');font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Medium.otf) format('opentype');font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Bold.otf) format('opentype');font-weight:700;font-style:normal;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#F6F4F1;color:#111;font-family:'Neue Montreal','Helvetica Neue',Arial,sans-serif;font-size:18px;line-height:1.5;font-weight:400}
a{color:inherit}
input::placeholder,textarea::placeholder{color:#8A8A8A}
[hidden]{display:none!important}
.screen{background:#0B0B0B;color:#fff;padding:32px 0 72px}
.wrap{max-width:920px;margin:0 auto;padding:0 24px}
.kicker{display:inline-flex;align-items:center;margin:40px 0 0;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:7px 14px;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#F2F2F2}
h1{margin:22px 0 0;max-width:16ch;font-size:clamp(42px,6vw,72px);line-height:.98;letter-spacing:-.045em;font-weight:300}
h1 b{font-weight:500}
.lead{margin:22px 0 0;max-width:620px;font-size:20px;line-height:1.45;font-weight:400;color:#F3F3F3}
.video{margin-top:40px;border-radius:24px;overflow:hidden;background:#000;aspect-ratio:16/9;box-shadow:0 40px 90px rgba(0,0,0,.45);outline:1px solid rgba(255,255,255,.14)}
.video iframe{width:100%;height:100%;border:none;display:block}
.rest{padding:56px 0 88px}
.stack{display:flex;flex-direction:column;gap:18px}
.card{background:#fff;border:1px solid #E7E3DC;border-radius:28px;padding:32px 32px 30px;display:flex;flex-direction:column;gap:12px;box-shadow:0 18px 50px rgba(20,16,12,.05)}
.eyebrow{margin:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#8A8178}
.card h2{margin:0;font-size:30px;line-height:1.12;letter-spacing:-.035em;font-weight:500}
.card p{margin:0;font-size:17px;font-weight:300;color:#3A3A3A}
.btn{position:relative;overflow:hidden;z-index:0;cursor:pointer;text-decoration:none;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-family:inherit;transition:color .45s ease-in-out;border-radius:999px}
.btn:after{content:"";position:absolute;inset:0;z-index:-1;transform:translateY(100%);transition:transform .45s ease-in-out}
.btn:hover:after,.btn:focus-visible:after{transform:translateY(0)}
.btn-dark{background:#111;color:#fff;border:1.5px solid #111}
.btn-dark:after{background:#fff}
.btn-dark:hover,.btn-dark:focus-visible{color:#111}
.btn-dark:disabled{opacity:.55;cursor:progress}
.field{display:flex;flex-direction:column;gap:8px}
.field label,.stages legend{font-size:13px;font-weight:500;letter-spacing:.02em}
.field input,.field textarea{font:inherit;font-size:16px;border:1px solid #D9D4CC;background:#FBFBF9;color:#111;width:100%}
.field input{height:52px;padding:0 20px;border-radius:999px}
.field textarea{min-height:140px;padding:16px 20px;border-radius:20px;resize:vertical}
.field input:focus,.field textarea:focus{outline:none;border-color:#111;background:#fff}
.stages{border:0;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}
.stages label{display:flex;align-items:center;gap:12px;border:1px solid #D9D4CC;border-radius:999px;padding:14px 18px;cursor:pointer;font-size:16px;font-weight:400;background:#FBFBF9}
.stages label:has(input:checked){border-color:#111;background:#fff}
.stages input{accent-color:#111;width:18px;height:18px;margin:0}
.contact{display:flex;flex-wrap:wrap;gap:10px}
.contact a{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border:1px solid #111;border-radius:999px;text-decoration:none;font-size:16px;font-weight:500}
.contact a:hover{background:#111;color:#fff}
.ig{gap:10px;min-height:58px;padding:5px 18px 5px 5px;background:#111;color:#fff;border-color:#111}
.ig:hover{background:#2A2A2A;color:#fff}
.ig-photo{width:46px;height:46px;border-radius:999px;padding:2px;background:linear-gradient(135deg,#f9ce34,#ee2a7b 55%,#6228d7);flex:none}
.ig-photo img{width:100%;height:100%;border-radius:999px;object-fit:cover;object-position:center 15%;display:block;border:2px solid #fff}
.error{font-size:14px;color:#9B1C1C;text-align:center;margin:0}
@media (max-width:700px){
  .screen{padding:24px 0 48px}
  .wrap{padding:0 18px}
  h1{max-width:none}
  .card{padding:24px 20px}
  .card h2{font-size:26px}
  .rest{padding:28px 0 64px}
}
.puerta{min-height:100vh;padding:24px 0 72px;background:#0B0B0B;color:#fff}
.puerta .wrap{max-width:560px}
.puerta .card{margin-top:32px;color:#111}
.puerta .aviso{padding:14px 18px;border-radius:16px;background:#FBE9E9;color:#8A1515;font-size:16px;font-weight:400}
.puerta .otra{margin:26px 0 0;font-size:17px;color:#F3F3F3}
</style>
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zy9mb9d2yq");
</script>
</head>
<body>
<main class="puerta"><div class="wrap">
<a href="https://closwork.com/"><img src="/webinar/assets/logo-white.svg" alt="Closwork" style="height:30px;width:auto;display:block"></a>
<h1 style="font-size:clamp(38px,8vw,56px)">Entra a tu <b>workshop</b></h1>
<form class="card" method="post" action="/workshop/clase/">
__AVISO__
<div class="field"><label for="correo">Correo con el que pagaste</label><input id="correo" name="correo" type="email" autocomplete="email" required placeholder="tu@correo.com"></div>
<button class="btn btn-dark" type="submit" style="height:56px;font-size:17px;font-weight:500">Ver la clase</button>
</form>
<p class="otra">¿Todavía no lo tienes? <a href="/workshop/"><b>Mira qué incluye</b></a>.</p>
</div></main>
</body>
</html>
`;

const CLASE = String.raw`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bienvenido | Workshop Closwork</title>
<meta name="description" content="Bienvenido. Hoy vas a ver algo de mucho valor: el workshop de Closwork para integrar closers.">
<meta name="robots" content="noindex">
<link rel="icon" type="image/svg+xml" href="/webinar/favicon.svg">
<style>
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Light.otf) format('opentype');font-weight:300;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Regular.otf) format('opentype');font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Medium.otf) format('opentype');font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:'Neue Montreal';src:url(/webinar/fonts/NeueMontreal-Bold.otf) format('opentype');font-weight:700;font-style:normal;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#F6F4F1;color:#111;font-family:'Neue Montreal','Helvetica Neue',Arial,sans-serif;font-size:18px;line-height:1.5;font-weight:400}
a{color:inherit}
input::placeholder,textarea::placeholder{color:#8A8A8A}
[hidden]{display:none!important}
.screen{background:#0B0B0B;color:#fff;padding:32px 0 72px}
.wrap{max-width:920px;margin:0 auto;padding:0 24px}
.kicker{display:inline-flex;align-items:center;margin:40px 0 0;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:7px 14px;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#F2F2F2}
h1{margin:22px 0 0;max-width:16ch;font-size:clamp(42px,6vw,72px);line-height:.98;letter-spacing:-.045em;font-weight:300}
h1 b{font-weight:500}
.lead{margin:22px 0 0;max-width:620px;font-size:20px;line-height:1.45;font-weight:400;color:#F3F3F3}
.video{margin-top:40px;border-radius:24px;overflow:hidden;background:#000;aspect-ratio:16/9;box-shadow:0 40px 90px rgba(0,0,0,.45);outline:1px solid rgba(255,255,255,.14)}
.video iframe{width:100%;height:100%;border:none;display:block}
.rest{padding:56px 0 88px}
.stack{display:flex;flex-direction:column;gap:18px}
.card{background:#fff;border:1px solid #E7E3DC;border-radius:28px;padding:32px 32px 30px;display:flex;flex-direction:column;gap:12px;box-shadow:0 18px 50px rgba(20,16,12,.05)}
.eyebrow{margin:0;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#8A8178}
.card h2{margin:0;font-size:30px;line-height:1.12;letter-spacing:-.035em;font-weight:500}
.card p{margin:0;font-size:17px;font-weight:300;color:#3A3A3A}
.btn{position:relative;overflow:hidden;z-index:0;cursor:pointer;text-decoration:none;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-family:inherit;transition:color .45s ease-in-out;border-radius:999px}
.btn:after{content:"";position:absolute;inset:0;z-index:-1;transform:translateY(100%);transition:transform .45s ease-in-out}
.btn:hover:after,.btn:focus-visible:after{transform:translateY(0)}
.btn-dark{background:#111;color:#fff;border:1.5px solid #111}
.btn-dark:after{background:#fff}
.btn-dark:hover,.btn-dark:focus-visible{color:#111}
.btn-dark:disabled{opacity:.55;cursor:progress}
.field{display:flex;flex-direction:column;gap:8px}
.field label,.stages legend{font-size:13px;font-weight:500;letter-spacing:.02em}
.field input,.field textarea{font:inherit;font-size:16px;border:1px solid #D9D4CC;background:#FBFBF9;color:#111;width:100%}
.field input{height:52px;padding:0 20px;border-radius:999px}
.field textarea{min-height:140px;padding:16px 20px;border-radius:20px;resize:vertical}
.field input:focus,.field textarea:focus{outline:none;border-color:#111;background:#fff}
.stages{border:0;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}
.stages label{display:flex;align-items:center;gap:12px;border:1px solid #D9D4CC;border-radius:999px;padding:14px 18px;cursor:pointer;font-size:16px;font-weight:400;background:#FBFBF9}
.stages label:has(input:checked){border-color:#111;background:#fff}
.stages input{accent-color:#111;width:18px;height:18px;margin:0}
.contact{display:flex;flex-wrap:wrap;gap:10px}
.contact a{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border:1px solid #111;border-radius:999px;text-decoration:none;font-size:16px;font-weight:500}
.contact a:hover{background:#111;color:#fff}
.ig{gap:10px;min-height:58px;padding:5px 18px 5px 5px;background:#111;color:#fff;border-color:#111}
.ig:hover{background:#2A2A2A;color:#fff}
.ig-photo{width:46px;height:46px;border-radius:999px;padding:2px;background:linear-gradient(135deg,#f9ce34,#ee2a7b 55%,#6228d7);flex:none}
.ig-photo img{width:100%;height:100%;border-radius:999px;object-fit:cover;object-position:center 15%;display:block;border:2px solid #fff}
.error{font-size:14px;color:#9B1C1C;text-align:center;margin:0}
@media (max-width:700px){
  .screen{padding:24px 0 48px}
  .wrap{padding:0 18px}
  h1{max-width:none}
  .card{padding:24px 20px}
  .card h2{font-size:26px}
  .rest{padding:28px 0 64px}
}
</style>
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zy9mb9d2yq");
</script>
</head>
<body>
<header class="screen">
<div class="wrap">
<a href="https://closwork.com/"><img src="/webinar/assets/logo-white.svg" alt="Closwork" style="height:30px;width:auto;display:block"></a>
<p class="kicker">Workshop</p>
<h1 id="titulo">Bienvenido. <b>Hoy vas a ver algo de mucho valor.</b></h1>
<p class="lead">Haz clic en play para iniciar el workshop. Ten a la mano lápiz y papel.</p>
<div class="video">
<iframe src="__VIDEO__" title="Workshop Closwork" style="width: 100%; border: none; aspect-ratio: 16/9;" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;" allowfullscreen></iframe>
</div>
</div>
</header>

<main class="rest">
<div class="wrap stack">
<section class="card">
<p class="eyebrow">Para llevarte</p>
<h2>Materiales descargables</h2>
<p>El material del workshop, para tenerlo a la mano.</p>
<a class="btn btn-dark" href="https://drive.google.com/file/d/1F3_y6n--7UawG1kB_AF2BBJxd8lqeuba/view?usp=sharing" target="_blank" rel="noopener" style="align-self:flex-start;height:52px;padding:0 24px;font-weight:500;font-size:16px;margin-top:6px">Descargar materiales</a>
</section>

<section class="card">
<p class="eyebrow">Tu bonus</p>
<h2>Base de closers en Closwork app</h2>
<p>Si sacaste 3 o 4 “sí” en el ejercicio 3, ya puedes buscar a quien cierre contigo. Regístrate como empresa con el correo de tu compra. Tienes 30 días de acceso.</p>
<a class="btn btn-dark" href="https://app.closwork.com/register/role" target="_blank" rel="noopener" style="align-self:flex-start;height:52px;padding:0 24px;font-weight:500;font-size:16px;margin-top:6px">Entrar a la base de closers</a>
</section>

<section class="card">
<p class="eyebrow">Si no tienes tiempo de buscar</p>
<h2>Concierge lo hace por ti</h2>
<p>Closwork busca a tu closer, lo coloca y supervisa sus llamadas.</p>
<a class="btn btn-dark" href="/workshop/diagnostico.html?utm_source=clase&utm_medium=web&utm_campaign=concierge" target="_blank" rel="noopener" style="align-self:flex-start;height:52px;padding:0 24px;font-weight:500;font-size:16px;margin-top:6px">Ver cómo funciona</a>
</section>

<section class="card">
<p class="eyebrow">Si quieres hablar</p>
<h2>Escríbeme</h2>
<p>Aquí estoy, directo.</p>
<div class="contact">
<a href="mailto:kevin@closwork.com">kevin@closwork.com</a>
<a class="ig" href="https://www.instagram.com/_kevindalba/" target="_blank" rel="noopener"><span class="ig-photo"><img src="/webinar/assets/kevin.jpg" alt=""></span>@_kevindalba</a>
</div>
</section>

<section class="card">
<p class="eyebrow">Cuando termines</p>
<h2>Cuéntanos tu caso</h2>
<p>Dinos en qué etapa estás y cómo te podemos ayudar a integrar closers.</p>
<form id="caso" action="#" method="post" novalidate style="display:flex;flex-direction:column;gap:16px;margin-top:8px">
<div class="field">
<label for="nombre">Nombre</label>
<input id="nombre" name="nombre" type="text" autocomplete="name" required placeholder="Tu nombre">
</div>
<div class="field">
<label for="correo">Correo</label>
<input id="correo" name="email" type="email" autocomplete="email" required placeholder="tu@correo.com">
</div>
<div class="field">
<label for="whatsapp">WhatsApp</label>
<input id="whatsapp" name="telefono" type="tel" autocomplete="tel" required placeholder="33 1234 5678">
</div>
<fieldset class="stages">
<legend>¿En qué etapa estás?</legend>
<label><input type="radio" name="etapa" value="Iniciando con sistema" required> Iniciando con sistema</label>
<label><input type="radio" name="etapa" value="Sistema de leads implementado"> Sistema de leads implementado</label>
<label><input type="radio" name="etapa" value="Sistema de generación de leads grande"> Sistema de generación de leads grande</label>
</fieldset>
<div class="field">
<label for="caso-texto">Tu caso</label>
<textarea id="caso-texto" name="caso" required maxlength="2000" placeholder="Qué está pasando en tu venta y cómo te podemos ayudar."></textarea>
</div>
<button id="caso-submit" class="btn btn-dark" type="submit" style="height:56px;font-size:17px;font-weight:500">Enviar mi caso</button>
<p id="caso-error" class="error" hidden>No pudimos enviar tu caso. Inténtalo de nuevo.</p>
</form>
<div id="caso-ok" hidden style="display:flex;flex-direction:column;gap:12px;margin-top:8px">
<div style="width:44px;height:44px;border-radius:50%;background:#111;display:flex;align-items:center;justify-content:center" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"></path></svg></div>
<p style="margin:0;font-size:26px;line-height:1.2;letter-spacing:-.03em;font-weight:300;color:#111">Listo. <b style="font-weight:500">Recibimos tu caso</b> y te escribimos pronto.</p>
</div>
</section>
</div>
</main>
<script>
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('caso');
  try {
    var saved = JSON.parse(localStorage.getItem('closwork_lead') || 'null');
    if (saved && saved.nombre) {
      var first = saved.nombre.trim().split(/\s+/)[0];
      var titulo = document.getElementById('titulo');
      titulo.textContent = 'Bienvenido, ' + first + '. ';
      var strong = document.createElement('b');
      strong.textContent = 'Hoy vas a ver algo de mucho valor.';
      titulo.appendChild(strong);
      form.nombre.value = saved.nombre;
      if (saved.email) form.email.value = saved.email;
      if (saved.telefono) form.telefono.value = saved.telefono;
    }
  } catch (err) {}

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.getAttribute('data-sending') === '1') return;
    var etapa = (form.querySelector('input[name="etapa"]:checked') || {}).value || '';
    var payload = {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      telefono: form.telefono.value.trim(),
      etapa: etapa,
      caso: form.caso.value.trim()
    };
    var submit = document.getElementById('caso-submit');
    var error = document.getElementById('caso-error');
    form.setAttribute('data-sending', '1');
    submit.disabled = true;
    error.hidden = true;
    fetch('/api/webinar-caso', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('caso');
      form.hidden = true;
      document.getElementById('caso-ok').hidden = false;
    }).catch(function () {
      form.removeAttribute('data-sending');
      submit.disabled = false;
      error.hidden = false;
    });
  });
});
</script>
__PIXEL__
</body>
</html>
`;

const PIXEL = String.raw`<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','__ID__');fbq('track','PageView');
// La compra se cuenta una sola vez, al volver de Stripe
if(new URLSearchParams(location.search).get('compra')==='1'){
  var hecho=null;try{hecho=localStorage.getItem('cw_compra')}catch(e){}
  if(hecho!=='__PAGO__'){
    fbq('track','Purchase',{content_name:'Workshop de cierre',value:399,currency:'MXN'},{eventID:'__PAGO__'});
    try{localStorage.setItem('cw_compra','__PAGO__')}catch(e){}
  }
}
</script>`;

const pon = (t, k, v) => t.split(k).join(v);
export const puerta = aviso => pon(PUERTA, '__AVISO__', aviso ? '<p class="aviso" role="alert">' + aviso + '</p>' : '');
export const clase = ({ video, pixel, pago }) => pon(pon(CLASE, '__VIDEO__', video.replace(/&/g, '&amp;')), '__PIXEL__', pixel ? pon(pon(PIXEL, '__ID__', pixel), '__PAGO__', pago) : '');
