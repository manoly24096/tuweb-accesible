# Tarjeta digital — Tu Web Accesible

Tarjeta de presentación digital de **Manuel Prado Contreras**, Fundador & CEO de Tu Web Accesible.

**URL pública:** <https://www.tuweb-accesible.com/tarjeta/>

Es un sitio **estático** (HTML + CSS + JavaScript, sin dependencias ni build). Vive dentro de
`tuweb-agencia/public/tarjeta/`, así que se publica junto con el resto de la web.

---

## 1. Archivos

```
tarjeta/
├── index.html              Estructura de la tarjeta
├── styles.css              Identidad visual: misma paleta que tuweb-accesible.com (azul marino / azul de marca / blanco)
├── script.js               WhatsApp, guardar contacto y compartir
├── contacto.vcf            Contacto descargable (vCard 3.0, Android + iPhone)
├── manifest.webmanifest    Permite "Añadir a pantalla de inicio"
├── README.md               Este archivo
└── assets/
    ├── logo.png            Logo antiguo en PNG (ya no se usa; la cabecera usa /logo-horizontal-oscuro.svg)
    ├── qr.svg              Código QR vectorial
    ├── qr.png              Código QR en PNG (740 px, corrección de errores H)
    ├── qr-resena.svg       QR del enlace para dejar reseña en Google
    ├── qr-resena.png       Lo mismo en PNG (740 px)
    ├── resena-imprimible.png  Tarjetita para imprimir con el QR de reseñas
    ├── og-tarjeta-v4.png   Imagen 1200×630 al compartir en redes (logo igual al de la web)
    └── favicon.ico
```

## 2. Ver la tarjeta en local

Desde la raíz del proyecto `tuweb-agencia`:

```bash
npm run dev
# abre http://localhost:3000/tarjeta/
```

O, sin Next, sirviendo solo esta carpeta:

```bash
cd public/tarjeta && python3 -m http.server 8080
# abre http://localhost:8080/
```

> Abrir `index.html` con doble clic (`file://`) también funciona, pero el botón
> **Compartir** no podrá copiar al portapapeles: el navegador exige HTTPS o localhost.

## 3. Publicar

El dominio `tuweb-accesible.com` lo sirve **Vercel**, no un hosting con cPanel.
No hay `public_html` donde subir archivos: el despliegue es por CLI.

```bash
cd tuweb-agencia
npm run build          # confirma que compila sin errores
vercel --prod
```

Tras el despliegue, la tarjeta queda en `https://www.tuweb-accesible.com/tarjeta/`.
HTTPS lo aporta Vercel automáticamente; no hay que configurar certificados.

`next.config.ts` incluye un *rewrite* de `/tarjeta` y `/tarjeta/` a
`/tarjeta/index.html`, porque Next sirve `public/` por ruta exacta y no resuelve
el índice de una carpeta. Si alguna vez se mueve esta carpeta, hay que
actualizar ese rewrite.

> **Las rutas internas son absolutas** (`/tarjeta/styles.css`, `/tarjeta/assets/…`).
> Es a propósito: Vercel redirige `/tarjeta/` a `/tarjeta` (sin barra final), y con rutas
> relativas el CSS y los iconos se romperían en esa URL. La contrapartida es que la carpeta
> debe publicarse siempre colgando de la raíz del dominio y llamarse `tarjeta`.
> Si alguna vez se publica en otra ruta, hay que cambiar ese prefijo en `index.html`.

### Comprobar que funciona

```bash
curl -I https://www.tuweb-accesible.com/tarjeta/          # 200
curl -I https://www.tuweb-accesible.com/tarjeta/contacto.vcf
```

Y desde el móvil: pulsar los seis botones y escanear el QR con la cámara.

## 4. Código QR

`assets/qr.png` y `assets/qr.svg` codifican exactamente
`https://www.tuweb-accesible.com/tarjeta/` — la URL real, no un enlace temporal.

- Corrección de errores **H** (30 %): sigue leyéndose impreso, rayado o con un logo encima.
- Negro sobre blanco puro, el contraste máximo posible.
- Para imprimir usa el **SVG** (escala sin pixelarse). Tamaño mínimo recomendado: **2,5 cm** de lado.
- Deja siempre un margen blanco alrededor (ya viene incluido en el archivo).

Si algún día cambia la URL, hay que **regenerar** ambos archivos; un QR no se puede editar.

### QR de reseñas

`assets/qr-resena.png` y `assets/qr-resena.svg` codifican el enlace directo para dejar una
reseña en el Perfil de Empresa de Google: `https://g.page/r/CYXvdT3Kz8xhEAE/review`
(mismas reglas: corrección H, negro sobre blanco). La tarjeta también tiene el botón
**"Dejar una reseña en Google"** con ese enlace. `assets/resena-imprimible.png` es una
tarjetita lista para imprimir y entregar en persona.

## 5. Tarjeta NFC

Las etiquetas NFC regrabables (NTAG213/215/216) guardan un registro de tipo
**URL**. Hay que grabar esta dirección:

```
https://www.tuweb-accesible.com/tarjeta/
```

**Android** — con la app *NFC Tools* (gratuita):

1. Abre NFC Tools → pestaña **Escribir** → **Añadir un registro**.
2. Elige **URL / URI** y pega la dirección de arriba.
3. Pulsa **Escribir** y acerca la etiqueta a la parte trasera del teléfono.
4. Opcional: **Otras funciones → Bloquear etiqueta** para que nadie pueda reescribirla
   (es irreversible — compruébala antes).

**iPhone** (iPhone 7 o posterior) — con *NFC Tools* for iOS, mismos pasos.
Para *leer* una etiqueta no hace falta ninguna app: iOS y Android la detectan solos.

Una etiqueta NTAG213 (144 bytes) sobra para esta URL de 44 caracteres.

## 6. Qué comprueba el navegador y qué no

- **WhatsApp**: no existe forma fiable de verificar desde el navegador si un número
  tiene cuenta; cualquier comprobación sería inventada. `script.js` elige el destino
  correcto según el dispositivo (app en móvil, WhatsApp Web en escritorio) y es
  WhatsApp quien confirma la cuenta al abrirse.
- **Compartir**: usa la Web Share API donde existe (todo el móvil moderno) y, si no,
  copia el enlace al portapapeles. Cancelar el menú de compartir no se trata como error.
- **Guardar contacto**: el enlace a `contacto.vcf` funciona incluso con JavaScript
  desactivado. En iOS y Android el archivo abre la ficha de contacto del sistema.

## 7. Cambiar los datos

Los datos de contacto están en tres sitios y deben coincidir:

1. `index.html` — texto visible, enlaces `tel:` / `mailto:` y el JSON-LD del `<head>`.
2. `script.js` — el objeto `DATOS` del inicio.
3. `contacto.vcf` — la vCard que se descarga.

---

Tu Web Accesible · Desarrollo de Software a Medida
