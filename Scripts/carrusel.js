/* =========================================================
   Carruseles horizontales (vitrina de premios y vídeos)
   - Avanzan solos cada pocos segundos y vuelven al principio.
   - Se paran mientras pasas el ratón, tocas o usas el teclado,
   cuando no están a la vista y para siempre si reproduces un vídeo.
   - También se pueden mover con el dedo o con las flechas.
   ========================================================= */
(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll(".carousel").forEach(c => {
        const track = c.querySelector(".carousel-track");
        if (!track) return;
        const delay = +c.dataset.auto || 0;
        let paused = false, visible = false, resumeAt = 0;

        const stepSize = () => {
            const first = track.firstElementChild;
            const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
            return first ? first.getBoundingClientRect().width + gap : track.clientWidth;
        };
        const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
        const atStart = () => track.scrollLeft <= 8;

        function go(dir) {
            if (dir > 0 && atEnd()) track.scrollTo({ left: 0, behavior: "smooth" });
            else if (dir < 0 && atStart()) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
            else track.scrollBy({ left: dir * stepSize(), behavior: "smooth" });
        }
        function updateButtons() {
            c.classList.toggle("at-start", atStart());
            c.classList.toggle("at-end", atEnd());
        }
        // Una pausa corta tras tocarlo a mano, para que no "se escape"
        const hold = (ms = 6000) => { resumeAt = Date.now() + ms; };

        c.querySelectorAll(".carousel-btn").forEach(b => b.addEventListener("click", () => { go(+b.dataset.dir); hold(); }));
        track.addEventListener("scroll", updateButtons, { passive: true });
        addEventListener("resize", updateButtons);
        updateButtons();

        c.addEventListener("mouseenter", () => { paused = true; });
        c.addEventListener("mouseleave", () => { paused = false; });
        c.addEventListener("focusin", () => { paused = true; });
        c.addEventListener("focusout", () => { paused = false; });
        track.addEventListener("pointerdown", () => hold(8000), { passive: true });
        track.addEventListener("wheel", () => hold(), { passive: true });

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 }).observe(c);
        } else visible = true;

        if (delay && !reduce) {
            setInterval(() => {
                if (paused || !visible || document.hidden || c.dataset.stopped || Date.now() < resumeAt) return;
                if (track.scrollWidth <= track.clientWidth + 8) return; // todo cabe: no hace falta moverlo
                go(1);
            }, delay);
        }
    });
})();
