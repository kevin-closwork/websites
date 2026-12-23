/* Lógica compartida: textos de config.js, píxel, UTM y avisos. No hace falta editarlo. */
(function () {
  var C = window.CW, UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function guarda(tienda, llave, valor) { try { window[tienda].setItem(llave, valor); } catch (e) {} }
  function lee(tienda, llave) { try { return window[tienda].getItem(llave); } catch (e) { return null; } }

  // Precio y bloques que se prenden o apagan
  document.querySelectorAll('[data-precio]').forEach(function (n) { n.textContent = C.precio; });
  document.querySelectorAll('[data-dias]').forEach(function (n) { n.textContent = C.diasApp; });
  document.querySelectorAll('[data-si]').forEach(function (n) { n.hidden = !C.muestra[n.dataset.si]; });
  document.querySelectorAll('[data-correo]').forEach(function (n) { n.textContent = C.correo; if (n.href) n.href = 'mailto:' + C.correo; });

  // UTM: se guardan al llegar y viajan hasta Stripe
  var q = new URLSearchParams(location.search), utm = {};
  UTM.forEach(function (k) { var v = q.get(k); if (v) utm[k] = v.replace(/[^\w-]/g, '-').slice(0, 150); });
  if (Object.keys(utm).length) guarda('sessionStorage', 'cw_utm', JSON.stringify(utm));
  else { try { utm = JSON.parse(lee('sessionStorage', 'cw_utm')) || {}; } catch (e) { utm = {}; } }

  // Píxel de Meta: solo carga si hay ID
  if (C.pixel) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', C.pixel);
    window.fbq('track', 'PageView');
  }
  function evento(nombre, datos, id) { if (window.fbq) window.fbq('track', nombre, datos || {}, id ? { eventID: id } : undefined); }

  // Aviso cuando falta un dato
  function falta(texto, link, etiqueta) {
    var v = document.querySelector('.aviso'); if (v) v.remove();
    var d = document.createElement('div'); d.className = 'aviso'; d.setAttribute('role', 'status');
    var s = document.createElement('span'); s.textContent = texto; d.appendChild(s);
    if (link) { var a = document.createElement('a'); a.href = link; a.textContent = etiqueta; d.appendChild(a); }
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Cerrar'; b.onclick = function () { d.remove(); }; d.appendChild(b);
    document.body.appendChild(d);
  }

  function wa(texto) { return C.whatsapp ? 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(texto) : ''; }

  // Botones con data-link="grupo": toman su URL de config.js
  document.querySelectorAll('[data-link]').forEach(function (a) {
    var k = a.dataset.link, url = k === 'whatsapp' ? wa(a.dataset.texto || '') : C[k];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else a.addEventListener('click', function (e) { e.preventDefault(); falta('Vista previa: falta "' + k + '" en config.js.'); });
  });

  window.CWX = { utm: utm, evento: evento, falta: falta, wa: wa, guarda: guarda, lee: lee };
})();
