/* =========================================================
   Vídeos: YouTube solo se carga al pulsar, y solo si se han
   aceptado las cookies. Si se rechazaron, el vídeo se abre en
   YouTube en otra pestaña.
   Las miniaturas se sirven desde Images/videos/<id>.jpg;
   si aún no están descargadas, se usan las de YouTube.
   ========================================================= */
document.querySelectorAll(".video-thumb[data-yt]").forEach(btn => {
    const id = btn.dataset.yt;
    const img = btn.querySelector("img");
    const fallback = () => {
        if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }
    };
    if (img) {
        img.addEventListener("error", fallback);
        if (img.complete && img.naturalWidth === 0 && img.currentSrc) fallback();
    }

    function embed() {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
        iframe.title = btn.getAttribute("aria-label").replace(/^Reproducir:\s*/, "");
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.className = "video-frame";
        const car = btn.closest(".carousel");
        if (car) car.dataset.stopped = "1"; // con un vídeo en marcha, el carrusel se queda quieto
        btn.replaceWith(iframe);
    }
    const openOnYoutube = () => window.open(`https://www.youtube.com/watch?v=${id}`, "_blank", "noopener");
    const play = choice => (choice === "aceptar" ? embed() : openOnYoutube());

    btn.addEventListener("click", () => {
        if (typeof NoninaConsent === "undefined") return embed();
        if (NoninaConsent.decided()) return play(NoninaConsent.accepted() ? "aceptar" : "rechazar");
        NoninaConsent.ask(play);
    });
});
