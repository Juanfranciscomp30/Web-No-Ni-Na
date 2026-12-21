/* =========================================================
   CHARANGA NO NI NÁ — animaciones y lógica de la página
   Menos es más: entrada del título, apariciones suaves al
   hacer scroll, contadores y confeti al enviar.
   ========================================================= */
const hasGsap = typeof gsap !== "undefined";
if (hasGsap && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const animate = hasGsap && !reduceMotion;

/* ---------- Datos de contacto desde config.js ---------- */
(() => {
    const set = (id, prop, val) => { const el = document.getElementById(id); if (el) el[prop] = val; };
    set("contact-wa", "href", waLink());
    set("wa-text", "textContent", NONINA.telefonoVisible);
    set("footer-wa", "href", waLink());
    set("contact-tel", "href", `tel:+${NONINA.whatsapp}`);
    set("tel-text", "textContent", NONINA.telefonoVisible);
    set("contact-mail", "href", esMovil ? mailtoLink() : gmailLink());
    if (!esMovil) { set("contact-mail", "target", "_blank"); set("contact-mail", "rel", "noopener"); }
    set("mail-text", "textContent", NONINA.email);
    set("contact-ig", "href", NONINA.instagram);
    set("footer-ig", "href", NONINA.instagram);
    set("contact-tt", "href", NONINA.tiktok);
    set("footer-tt", "href", NONINA.tiktok);
    set("zona-text", "textContent", NONINA.zona);
    set("year", "textContent", new Date().getFullYear());
    document.querySelectorAll(".js-email").forEach(el => el.textContent = NONINA.email);

    const sel = document.getElementById("f-evento");
    if (sel) {
        NONINA.eventos.forEach(e => sel.add(new Option(e, e)));
        sel.add(new Option("Otro", "Otro"));
    }
    const fecha = document.getElementById("f-fecha");
    if (fecha) fecha.min = new Date().toISOString().split("T")[0];
})();

/* ---------- Navegación: fondo al bajar, se esconde al bajar y vuelve al subir ---------- */
(() => {
    const nav = document.querySelector(".nav");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-links");
    if (!nav) return;
    const links = [...document.querySelectorAll(".nav-links a[href^='#']:not(.btn)")];
    const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
    let lastY = scrollY;

    const onScroll = () => {
        const y = scrollY;
        nav.classList.toggle("scrolled", y > 30);
        const menuOpen = menu && menu.classList.contains("open");
        nav.classList.toggle("hide", !menuOpen && y > 500 && y > lastY + 4);
        if (y < lastY - 4 || y < 500) nav.classList.remove("hide");
        lastY = y;
        let current = null;
        sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s; });
        links.forEach(l => l.classList.toggle("active", !!current && l.getAttribute("href") === "#" + current.id));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
        const setOpen = open => {
            menu.classList.toggle("open", open);
            document.body.classList.toggle("menu-open", open);
            toggle.setAttribute("aria-expanded", open);
            toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        };
        toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
        menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
        document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    }
})();

/* ---------- Entrada del hero ---------- */
if (animate && document.querySelector(".hero")) {
    gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".hero-line .word", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".hero-eyebrow, .hero-sub, .hero-actions", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.7")
        .from(".hero-logo", { scale: 0.85, opacity: 0, rotate: -6, duration: 1.2, ease: "back.out(1.4)" }, 0.1)
        .from(".sticker", { scale: 0, rotate: -120, duration: 0.9, ease: "back.out(1.8)" }, "-=0.6");

    // El logo flota un poco al hacer scroll (parallax suave)
    gsap.to(".hero-logo", { yPercent: 12, rotate: 4, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
}

/* ---------- Apariciones al hacer scroll ---------- */
if (animate) {
    gsap.utils.toArray(".reveal").forEach(el => {
        gsap.from(el, {
            y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
    });
    // Los estilos del repertorio aparecen uno a uno
    gsap.from(".styles span", {
        y: 30, opacity: 0, stagger: 0.04, duration: 0.5, ease: "power2.out",
        scrollTrigger: { trigger: ".styles", start: "top 85%", once: true }
    });
    // La marquesina acelera un poco cuando haces scroll
    const track = document.querySelector(".marquee-track");
    if (track) {
        ScrollTrigger.create({
            onUpdate: self => {
                const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
                track.style.animationDuration = `${32 / (1 + v)}s`;
            }
        });
    }
}

/* ---------- Contadores de las cifras ---------- */
(() => {
    const nums = document.querySelectorAll(".stat-num[data-count]");
    if (!animate || !nums.length) return;
    nums.forEach(el => {
        const end = +el.dataset.count;
        const start = end > 1000 ? end - 30 : 0;
        const obj = { v: start };
        el.textContent = start;
        gsap.to(obj, {
            v: end, duration: 1.6, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => { el.textContent = Math.round(obj.v); }
        });
    });
})();

/* ---------- Confeti (al enviar el formulario o terminar el chat) ---------- */
window.fireConfetti = function (origin) {
    if (!animate) return;
    const r = (origin || document.body).getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + Math.min(r.height / 2, innerHeight / 2);
    const colors = ["#ff00ff", "#2f86ff", "#ffffff", "#ff5cff"];
    for (let i = 0; i < 60; i++) {
        const c = document.createElement("div");
        c.className = "confetti";
        c.style.background = colors[i % colors.length];
        document.body.appendChild(c);
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * 240;
        gsap.set(c, { x: cx, y: cy, rotate: Math.random() * 360 });
        gsap.to(c, { x: cx + Math.cos(angle) * dist, y: cy + Math.sin(angle) * dist - 80, rotate: "+=" + (Math.random() * 720 - 360), duration: 0.9 + Math.random() * 0.5, ease: "power3.out" });
        gsap.to(c, { y: "+=" + (200 + Math.random() * 200), opacity: 0, delay: 0.8, duration: 1.2, ease: "power1.in", onComplete: () => c.remove() });
    }
};

/* ---------- Formulario de contacto ---------- */
(() => {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const fb = document.getElementById("form-feedback");
    const $ = id => document.getElementById(id);
    const required = ["f-nombre", "f-tel", "f-evento", "f-fecha", "f-lugar"];

    function validate() {
        let ok = true;
        required.forEach(id => {
            const el = $(id);
            const valid = el.value.trim() !== "" && (id !== "f-tel" || /^[+\d\s()-]{9,}$/.test(el.value.trim()));
            el.classList.toggle("is-invalid", !valid);
            if (!valid) ok = false;
        });
        const priv = $("f-privacidad");
        priv.classList.toggle("is-invalid", !priv.checked);
        if (!priv.checked) ok = false;
        return ok;
    }
    function buildMessage() {
        const fecha = $("f-fecha").value ? new Date($("f-fecha").value + "T12:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "";
        return [
            "¡Hola No Ni Ná! 🎺 Quiero pedir presupuesto:",
            "",
            `👤 Nombre: ${$("f-nombre").value.trim()}`,
            `📞 Teléfono: ${$("f-tel").value.trim()}`,
            `🎉 Evento: ${$("f-evento").value}`,
            `📅 Fecha: ${fecha}`,
            `📍 Localidad: ${$("f-lugar").value.trim()}`,
            $("f-horas").value ? `⏱️ Duración: ${$("f-horas").value}` : "",
            $("f-msg").value.trim() ? `\n💬 ${$("f-msg").value.trim()}` : ""
        ].filter(Boolean).join("\n");
    }
    function feedback(text, type) { fb.textContent = text; fb.className = "form-feedback " + type; }

    form.addEventListener("input", e => e.target.classList.remove("is-invalid"));
    form.addEventListener("change", e => e.target.classList.remove("is-invalid"));
    form.addEventListener("submit", e => {
        e.preventDefault();
        if (!validate()) return feedback("Revisa los campos marcados en rojo 👆", "err");
        window.open(waLink(buildMessage()), "_blank", "noopener");
        feedback("¡Genial! Se ha abierto WhatsApp con tu mensaje listo para enviar 🎉", "ok");
        fireConfetti(form);
    });
    $("send-mail").addEventListener("click", () => {
        if (!validate()) return feedback("Revisa los campos marcados en rojo 👆", "err");
        const subject = `Presupuesto ${$("f-evento").value} - ${$("f-nombre").value.trim()}`;
        const body = buildMessage();
        abrirCorreo(subject, body);
        fb.className = "form-feedback ok";
        fb.innerHTML = esMovil
            ? "Abriendo tu correo con el mensaje preparado ✉️ Solo te falta pulsar <strong>Enviar</strong>."
            : "Se ha abierto Gmail con el mensaje preparado ✉️ Solo te falta pulsar <strong>Enviar</strong>.";
        if (!esMovil) {
            const a = document.createElement("a");
            a.href = mailtoLink(subject, body);
            a.textContent = "¿No usas Gmail? Ábrelo con tu programa de correo";
            a.style.display = "block";
            a.style.marginTop = ".3rem";
            fb.appendChild(a);
        }
    });
})();
