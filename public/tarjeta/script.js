/* ==========================================================================
   Tu Web Accesible — Tarjeta digital
   Lógica: WhatsApp, guardar contacto (VCF) y compartir (Web Share API).
   Sin dependencias. El HTML funciona también con JavaScript desactivado.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- Datos */
  var DATOS = {
    // Cada canal tiene su propia dirección (todas muestran esta misma tarjeta,
    // ver next.config.ts) para contarlos por separado en Vercel Analytics:
    //   /tarjeta     → QR impreso      /tarjeta/nfc → chip NFC
    //   /tarjeta/wa  → botón Compartir (WhatsApp, etc.)
    // WhatsApp guarda la vista previa por URL y no se puede refrescar: si cambia la
    // imagen para compartir, usar una dirección nueva aquí (p. ej. /tarjeta/wa2).
    url:      'https://www.tuweb-accesible.com/tarjeta/wa',
    urlNfc:   'https://www.tuweb-accesible.com/tarjeta/nfc',
    nombre:   'Manuel Prado Contreras',
    empresa:  'Tu Web Accesible',
    cargo:    'Fundador & CEO | Desarrollador de Software',
    telefono: '+51921773497',          // formato E.164, necesario para wa.me
    correo:   'manuelprado@tuweb-accesible.com',
    web:      'https://www.tuweb-accesible.com'
  };

  var MENSAJE_WA =
    'Hola Manuel, vi tu tarjeta digital de Tu Web Accesible y quiero conversar sobre un proyecto.';

  /* ------------------------------------------------------- Aviso flotante */
  var toast = document.getElementById('toast');
  var toastTimer;

  function avisar(texto) {
    if (!toast) return;
    toast.textContent = texto;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  /* --------------------------------------------------------- 1. WhatsApp
     No existe forma fiable de comprobar desde el navegador si un número
     tiene WhatsApp: cualquier intento sería un dato inventado. Lo que sí
     se puede hacer es elegir el destino correcto según el dispositivo y
     dejar que WhatsApp confirme la cuenta:
       · Móvil     → api.whatsapp.com abre la app instalada.
       · Escritorio→ web.whatsapp.com (WhatsApp Web).
     Si el número no tuviera cuenta, WhatsApp muestra su propio aviso,
     que es la única confirmación auténtica posible.                       */
  var btnWa = document.getElementById('btn-whatsapp');

  if (btnWa) {
    var esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    var numero  = DATOS.telefono.replace(/\D/g, '');     // 51921773497
    var texto   = encodeURIComponent(MENSAJE_WA);

    btnWa.href = esMovil
      ? 'https://api.whatsapp.com/send?phone=' + numero + '&text=' + texto
      : 'https://web.whatsapp.com/send?phone=' + numero + '&text=' + texto;

    btnWa.addEventListener('click', function () {
      avisar('Abriendo WhatsApp…');
    });
  }

  /* ----------------------------------------------------- 2. Guardar contacto
     El enlace apunta a contacto.vcf (funciona sin JavaScript). Aquí solo se
     añade el aviso, porque iOS y Android abren el archivo con su propia
     ficha de contacto en lugar de descargarlo silenciosamente.            */
  var btnVcf = document.getElementById('btn-vcf');

  if (btnVcf) {
    btnVcf.addEventListener('click', function () {
      avisar('Abra el archivo descargado para añadirme a sus contactos');
    });
  }

  /* --------------------------------------------------------- 3. Compartir
     Web Share API cuando está disponible (prácticamente todo el móvil);
     si no, se copia el enlace al portapapeles; y si tampoco, se selecciona
     el texto para copiarlo a mano.                                        */
  var btnShare = document.getElementById('btn-share');

  function copiarAlPortapapeles(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }
    // Alternativa para navegadores antiguos o contextos sin HTTPS
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      ok ? resolve() : reject(new Error('copy-no-disponible'));
    });
  }

  if (btnShare) {
    btnShare.addEventListener('click', function () {
      var carga = {
        title: DATOS.nombre + ' — ' + DATOS.empresa,
        text:  DATOS.empresa + ' · Desarrollo de Software a Medida',
        url:   DATOS.url
      };

      if (navigator.share) {
        navigator.share(carga).catch(function (err) {
          // AbortError = el usuario cerró el menú de compartir: no es un fallo
          if (err && err.name !== 'AbortError') {
            copiarAlPortapapeles(DATOS.url)
              .then(function () { avisar('Enlace copiado al portapapeles'); })
              .catch(function () { avisar(DATOS.url); });
          }
        });
        return;
      }

      copiarAlPortapapeles(DATOS.url)
        .then(function () { avisar('Enlace copiado: ' + DATOS.url); })
        .catch(function () { avisar('Copia este enlace: ' + DATOS.url); });
    });
  }

  /* ------------------------------------------------- Grabar tarjeta NFC */
  // Web NFC solo existe en Chrome para Android (sitio con HTTPS). En cualquier
  // otro navegador el botón sigue oculto y nada de esto se ejecuta.
  var btnNfc = document.getElementById('btn-nfc');

  if (btnNfc && 'NDEFReader' in window) {
    btnNfc.hidden = false;
    var grabando = false;

    btnNfc.addEventListener('click', function () {
      if (grabando) return;
      grabando = true;
      var control = new AbortController();
      var limite = setTimeout(function () { control.abort(); }, 20000);
      avisar('Acerca la tarjeta NFC a la parte de atrás del celular…');

      new window.NDEFReader()
        .write({ records: [{ recordType: 'url', data: DATOS.urlNfc }] }, { signal: control.signal })
        .then(function () { avisar('¡Listo! La tarjeta NFC ya abre esta tarjeta.'); })
        .catch(function (err) {
          var nombre = err && err.name;
          if (nombre === 'AbortError') avisar('No se detectó ninguna tarjeta NFC. Inténtalo otra vez.');
          else if (nombre === 'NotAllowedError') avisar('Permite el acceso a NFC para grabar la tarjeta.');
          else if (nombre === 'NotSupportedError') avisar('Activa el NFC en los ajustes del celular.');
          else avisar('No se pudo grabar. Mantén la tarjeta quieta y vuelve a intentarlo.');
        })
        .then(function () { clearTimeout(limite); grabando = false; });
    });
  }
})();
