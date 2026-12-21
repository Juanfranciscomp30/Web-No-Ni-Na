/* =========================================================
   CONFIGURACIÓN DE LA CHARANGA NO NI NÁ
   Edita SOLO este archivo para cambiar datos de contacto
   y tipos de evento.
   ========================================================= */
const NONINA = {
    // --- CONTACTO ---------------------------------------
    // Número real de la charanga
    // WhatsApp en formato internacional, sin "+" ni espacios (ej: 34612345678)
    whatsapp: "34613045630",
    telefonoVisible: "+34 613 04 56 30",
    email: "charanganonina@gmail.com",
    instagram: "https://www.instagram.com/charanga_nonina/",
    tiktok: "https://www.tiktok.com/@charanga_nonina",
    zona: "Desde Málaga a toda España",

    // --- TIPOS DE EVENTO ---------------------------------
    // Aparecen como botones en el chatbot y en el formulario de contacto
    eventos: ["Boda", "Feria / Romería", "Fiesta de pueblo", "Despedida", "Cumpleaños", "Pasacalles / Cabalgata", "Evento de empresa"],

    // --- FOTOS (sección "Conócenos") ---------------------
    // Mete las fotos en la carpeta Images/fotos/ y añádelas aquí.
    // La primera sale más grande. "alt" describe la foto (ayuda a Google).
    fotos: [
        // { src: "Images/fotos/padul-2026.jpg", alt: "La charanga recogiendo el primer premio en Padul 2026" },
    ]
};

// Helper para enviar un correo a la charanga.
// En móvil abre la app de correo (mailto). En ordenador abre Gmail en una
// pestaña nueva con todo relleno, porque en muchos PCs mailto no hace nada
// (no hay programa de correo configurado).
const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
function mailtoLink(asunto, cuerpo) {
    const q = [];
    if (asunto) q.push("subject=" + encodeURIComponent(asunto));
    if (cuerpo) q.push("body=" + encodeURIComponent(cuerpo));
    return `mailto:${NONINA.email}${q.length ? "?" + q.join("&") : ""}`;
}
function gmailLink(asunto, cuerpo) {
    const p = new URLSearchParams({ view: "cm", fs: "1", to: NONINA.email });
    if (asunto) p.set("su", asunto);
    if (cuerpo) p.set("body", cuerpo);
    return `https://mail.google.com/mail/?${p}`;
}
function abrirCorreo(asunto, cuerpo) {
    if (esMovil) location.href = mailtoLink(asunto, cuerpo);
    else window.open(gmailLink(asunto, cuerpo), "_blank", "noopener");
}

// Helper para enlaces de WhatsApp con mensaje prellenado
function waLink(mensaje) {
    return `https://wa.me/${NONINA.whatsapp}?text=${encodeURIComponent(mensaje || "¡Hola No Ni Ná! 🎺")}`;
}
