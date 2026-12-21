/* =========================================================
   Aviso de cookies
   - Sale la primera vez que alguien entra.
   - "Aceptar": los vídeos de YouTube se reproducen dentro de la web.
   - "Rechazar": los vídeos se abren en YouTube, en otra pestaña,
     y en esta web no se carga nada de YouTube.
   - La elección se guarda en el navegador (solo esa palabra) y se
     puede cambiar en el pie: "Preferencias de cookies".
   ========================================================= */
const NoninaConsent = (() => {
    const KEY = "nonina-cookies";
    const box = document.getElementById("consent");
    let pending = null; // vídeo que el usuario quería ver antes de decidir

    const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
    const save = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* sin almacenamiento: vale para esta visita */ } current = v; };
    let current = get();

    function show() {
        if (!box) return;
        box.hidden = false;
        requestAnimationFrame(() => box.classList.add("show"));
    }
    function hide() {
        if (!box) return;
        box.classList.remove("show");
        setTimeout(() => { box.hidden = true; }, 350);
    }
    function choose(v) {
        save(v);
        hide();
        if (pending) { const fn = pending; pending = null; fn(v); }
    }

    if (box) {
        box.querySelectorAll("[data-consent]").forEach(b => b.addEventListener("click", () => choose(b.dataset.consent)));
    }
    document.querySelectorAll("[data-cookie-settings]").forEach(b => b.addEventListener("click", show));
    if (!current || location.hash === "#cookies") setTimeout(show, 600);

    return {
        accepted: () => current === "aceptar",
        decided: () => !!current,
        // Pide decisión y, cuando la haya, ejecuta fn(eleccion)
        ask(fn) { pending = fn; show(); }
    };
})();
