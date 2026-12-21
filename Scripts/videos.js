/* =========================================================
   Vídeos: YouTube solo se carga cuando pulsas el vídeo.
   Hasta entonces no se conecta con YouTube ni hay cookies.
   Las miniaturas se sirven desde Images/videos/<id>.jpg;
   si aún no están descargadas, se usan las de YouTube.
   ========================================================= */
document.querySelectorAll(".video-thumb[data-yt]").forEach(btn => {
    const img = btn.querySelector("img");
    const fallback = () => {
        if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.src = `https://i.ytimg.com/vi/${btn.dataset.yt}/hqdefault.jpg`; }
    };
    if (img) {
        img.addEventListener("error", fallback);
        if (img.complete && img.naturalWidth === 0 && img.currentSrc) fallback();
    }
    btn.addEventListener("click", () => {
        const id = btn.dataset.yt;
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
        iframe.title = btn.getAttribute("aria-label").replace(/^Reproducir:\s*/, "");
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.className = "video-frame";
        btn.replaceWith(iframe);
    });
});
