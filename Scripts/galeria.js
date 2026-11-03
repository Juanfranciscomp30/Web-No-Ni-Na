/* =========================================================
   Galería "Conócenos": pinta las fotos de NONINA.fotos
   (config.js) y las abre a pantalla completa al pulsarlas.
   ========================================================= */
(() => {
    const fotos = (typeof NONINA !== "undefined" && NONINA.fotos) || [];
    const gallery = document.getElementById("gallery");
    const lb = document.getElementById("lightbox");
    if (!gallery || !lb || !fotos.length) return;

    gallery.hidden = false;
    fotos.forEach((f, i) => {
        const btn = document.createElement("button");
        btn.className = "gallery-item reveal" + (i === 0 ? " big" : "");
        btn.setAttribute("aria-label", "Ampliar foto: " + (f.alt || "Charanga No Ni Ná"));
        const img = document.createElement("img");
        img.src = f.src;
        img.alt = f.alt || "Charanga No Ni Ná en directo";
        img.loading = i < 2 ? "eager" : "lazy";
        img.decoding = "async";
        btn.appendChild(img);
        btn.addEventListener("click", () => open(i));
        gallery.appendChild(btn);
    });

    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector(".lb-caption");
    let current = 0, lastFocus = null;

    function show(i) {
        current = (i + fotos.length) % fotos.length;
        lbImg.src = fotos[current].src;
        lbImg.alt = fotos[current].alt || "";
        lbCap.textContent = fotos[current].alt || "";
    }
    function open(i) {
        lastFocus = document.activeElement;
        show(i);
        lb.hidden = false;
        document.body.style.overflow = "hidden";
        lb.querySelector(".lb-close").focus();
    }
    function close() {
        lb.hidden = true;
        document.body.style.overflow = "";
        if (lastFocus) lastFocus.focus();
    }

    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
    lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    document.addEventListener("keydown", e => {
        if (lb.hidden) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(current - 1);
        if (e.key === "ArrowRight") show(current + 1);
    });

    // Deslizar con el dedo en el móvil
    let x0 = null;
    lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
        x0 = null;
    });
})();
