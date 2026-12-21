# Web Charanga No Ni Ná

Web de la Charanga No Ni Ná (Málaga): premios, vídeos, servicios, FAQ, chatbot (NoNiBot) y contacto por WhatsApp.

## Estructura
- `index.html` — la página principal
- `aviso-legal.html`, `privacidad.html`, `cookies.html` — páginas legales (enlazadas en el pie, el formulario y el chat)
- `CSS/style.css` — estilos (negro + rosa de la charanga, títulos en Anton sin efecto neón)
- `Scripts/config.js` — **datos de contacto** (WhatsApp, email, redes) y tipos de evento. Edita aquí.
- `Scripts/chatbot.js` — NoNiBot y preguntas frecuentes
- `Scripts/videos.js` — vídeos (YouTube solo se carga al pulsar)
- `Scripts/script.js` — animaciones y formulario
- `fonts/` y `vendor/` — fuentes y GSAP alojados en la propia web: la página no conecta con Google ni con CDNs, así que no hace falta aviso de cookies
- `Images/videos/` — miniaturas de los vídeos (`<id>.jpg`). Si falta alguna, se usa la de YouTube
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — para Google
- `HTML/index.html` — solo redirige a la raíz (enlaces antiguos)

## Antes de publicar
1. Rellena los datos marcados en rosa en `aviso-legal.html` y `privacidad.html` (titular, NIF y dirección).
2. Descarga las miniaturas de los vídeos en `Images/videos/` (ver comando abajo).
3. Si el dominio no es `www.charanganonina.es`, reemplaza esa dirección en los `.html`, `robots.txt` y `sitemap.xml`.
4. Al publicar: da de alta la web en Google Search Console y envía `sitemap.xml`.

### Descargar las miniaturas (PowerShell, desde la carpeta de la web)
```powershell
"nmmuQYZG8ug","JcM3lum2Rrs","LUXzf7J8Kbc","tbNfGFzfBds","CyRb0Mn2dug" | % { Invoke-WebRequest "https://i.ytimg.com/vi/$_/hqdefault.jpg" -OutFile "Images/videos/$_.jpg" }
```
