/* =====================================================================
   CONFIGURACIÓN DEL EMBUDO
   Lo único que hay que editar. Aplica a las dos páginas:
   index.html (venta) y diagnostico.html (Concierge).
   La clase vive en netlify/functions/clase: aquí no va su link, porque
   este archivo lo puede leer cualquiera.
   ===================================================================== */
window.CW = {
  // Oferta
  precio: '$399',            // como se lee en la página
  valor: 399,                // número que se manda a Meta en la compra
  moneda: 'MXN',
  diasApp: 30,               // días de acceso a la base de closers (bonus)

  // Links (vacío = la página avisa que falta, no se rompe)
  stripe: 'https://buy.stripe.com/bJe14mdnr7XUc0H5MX6Na16',   // $399 MXN
  whatsapp: '',              // solo números con lada: 5213300000000
  grupo: '',                 // https://chat.whatsapp.com/...
  agenda: '',                // Calendly, Cal.com, etc. para el diagnóstico
  correo: 'kevin@closwork.com',

  // Medición
  pixel: '1707107500913503', // ID del píxel de Meta

  // Guarda nombre, correo y WhatsApp antes de mandar a Stripe.
  // /api/workshop-lead solo avisa el registro. El acceso se manda
  // cuando Stripe confirma el pago.
  leads: '/api/workshop-lead',

  // Clínica en vivo. Vacío = "te avisamos la fecha por WhatsApp"
  clinicaFecha: '',          // 'jueves 14 de enero, 6:00 p. m.'

  // Apaga lo que no vayas a cumplir desde el primer día: false lo quita
  // de todas las páginas
  muestra: {
    garantia: false,         // sin reembolso: producto digital con acceso inmediato
    clinica: false,          // clínica en vivo cada dos semanas
    closeboard: true,        // bonus: base de closers en Closwork app
    factura: false,          // pregunta frecuente sobre factura
    caso: true               // caso de 6 a 30 vendedores que cuentas en la clase, sin nombre
  },

  // Testimonios. Solo se publican los que tengan permiso: true.
  // Mientras no haya link de Stripe (vista previa) se ven todos, con un aviso.
  // Son de clientes de Closwork que trabajaron con Andrés, no de compradores del workshop.
  testimonios: [
    {
      permiso: false,
      dato: 'De 10% a 70% de cierre',
      frase: 'Yo me pude retirar del proceso de venta',
      nombre: 'Ronel',
      empresa: 'Prestige Growth Partners',
      video: 'https://fast.wistia.net/embed/iframe/22xpkuadcy'
    },
    {
      permiso: false,
      dato: 'Casi 7% más de cierres',
      frase: 'Seguimos con lo mismo que teníamos antes, pero aumentamos un siete por ciento',
      nombre: 'Sebastián',
      empresa: 'empresa de importaciones',
      video: 'https://fast.wistia.net/embed/iframe/wg27x4kya7'
    }
  ]
};
