{
  const demo = document.getElementById("demo"), compra = document.getElementById("compra"), stato = document.getElementById("statoCompra");
  demo.href = SITO.demo;
  if (SITO.negozio) {
    compra.href = SITO.negozio;
    compra.removeAttribute("aria-disabled");
    compra.textContent = "Compra Valmorta";
    stato.textContent = "Il pagamento avviene sul sito del negozio.";
  }
  const anno = new Date().getFullYear();
  if (anno > 2026) document.getElementById("anno").textContent = "2026-" + anno;
  document.querySelector(".trailer source").addEventListener("error", () => {
    document.getElementById("statoTrailer").textContent = "Il trailer non si carica. Controlla la connessione e ricarica la pagina.";
  });
}

{
  const radice = document.documentElement, apertura = document.getElementById("inizio");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  radice.classList.remove("senza-js");

  // testata e voce attiva del menu
  new IntersectionObserver(([v]) => radice.classList.toggle("scesa", !v.isIntersecting), { rootMargin: "-90px 0px 0px" })
    .observe(document.querySelector(".titolo .azioni"));
  const voci = new Map([...document.querySelectorAll("nav a")].map(a => [document.querySelector(a.hash), a]));
  const guida = new IntersectionObserver(l => l.forEach(v => {
    if (v.isIntersecting) voci.get(v.target).setAttribute("aria-current", "true");
    else voci.get(v.target).removeAttribute("aria-current");
  }), { rootMargin: "-45% 0px -54%" });
  voci.forEach((a, s) => guida.observe(s));

  // comparsa allo scorrimento
  if (!quieto) {
    const sorge = new IntersectionObserver(l => l.forEach(v => {
      if (!v.isIntersecting) return;
      sorge.unobserve(v.target);
      v.target.classList.add("sorge");
      requestAnimationFrame(() => v.target.classList.remove("attesa"));
    }), { rootMargin: "0px 0px -9%" });
    document.querySelectorAll("[data-sorge]").forEach(e => {
      if (e.getBoundingClientRect().top < innerHeight) return;
      e.style.setProperty("--n", e.dataset.sorge || 0);
      e.classList.add("attesa");
      sorge.observe(e);
    });
  }

  // cenere: pochi granelli, trenta volte al secondo, solo mentre l'apertura si vede
  const tela = document.getElementById("cenere"), c = tela.getContext("2d");
  let largo = 0, alto = 0, granelli = [], vede = false, ultimo = 0, giro = 0;
  const nuovo = y => {
    const k = Math.random();
    return { x: Math.random() * largo, y: y ?? -8, r: .7 + k * 1.9, v: 9 + k * 24, f: Math.random() * 6.3, brace: Math.random() < .28 };
  };
  const misura = () => {
    if (tela.clientWidth === largo && Math.abs(tela.clientHeight - alto) < 120) return;
    tela.width = largo = tela.clientWidth;
    tela.height = alto = tela.clientHeight;
    granelli = Array.from({ length: Math.min(56, Math.round(largo / 24)) }, () => nuovo(Math.random() * alto));
  };
  const passo = ora => {
    giro = requestAnimationFrame(passo);
    if (ora - ultimo < 32) return;
    const dt = Math.min(.06, (ora - ultimo) / 1000);
    ultimo = ora;
    c.clearRect(0, 0, largo, alto);
    for (let i = 0; i < granelli.length; i++) {
      const g = granelli[i];
      g.y += g.v * dt;
      g.x += (Math.sin(ora / 2300 + g.f) * 11 + 7) * dt;
      if (g.y > alto + 8 || g.x > largo + 8) { granelli[i] = nuovo(); continue; }
      c.globalAlpha = (g.brace ? .55 + .3 * Math.sin(ora / 420 + g.f) : .38) * Math.min(1, g.y / 90 + .1);
      c.fillStyle = g.brace ? "#e59a55" : "#c9c7c0";
      c.beginPath();
      c.ellipse(g.x, g.y, g.r, g.r * .62, g.f + ora / 1900, 0, 6.3);
      c.fill();
    }
  };
  const muovi = () => {
    cancelAnimationFrame(giro);
    const attivo = vede && !document.hidden && !quieto;
    radice.classList.toggle("fermo", !attivo);
    if (attivo) { misura(); giro = requestAnimationFrame(passo); }
  };
  new IntersectionObserver(([v]) => { vede = v.isIntersecting; muovi(); }).observe(apertura);
  document.addEventListener("visibilitychange", muovi);
  addEventListener("resize", () => vede && !quieto && misura(), { passive: true });
}

{
  // il pannello di condivisione del telefono, oppure il link copiato
  const invita = document.getElementById("invita"), esito = document.getElementById("statoInvita");
  const dati = { title: "Valmorta", text: "Giochiamo a Valmorta? La demo è gratis, e si gioca insieme.", url: "https://orangelion40350.github.io/valmorta/" };
  invita.addEventListener("click", async () => {
    try {
      if (navigator.share) await navigator.share(dati);
      else { await navigator.clipboard.writeText(dati.text + " " + dati.url); esito.textContent = "Link copiato: incollalo nella chat dei tuoi amici."; }
    } catch (e) {
      if (e.name !== "AbortError") esito.textContent = "Il link non si è copiato. Eccolo: " + dati.url;
    }
  });
}
