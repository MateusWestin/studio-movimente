// Studio Movimente — interações
const WA = "5511974066804";

// Todos os botões abrem o WhatsApp com a mensagem certa
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

// Quebra os títulos em palavras (mantém <em> e <strong>)
function quebrarPalavras(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.append(p); return; }
          const w = document.createElement("span");
          w.className = "palavra";
          const i = document.createElement("span");
          i.textContent = p;
          w.append(i);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return el.querySelectorAll(".palavra > span");
}

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const titulos = [...document.querySelectorAll(".split")];
    const palavras = new Map(titulos.map((t) => [t, quebrarPalavras(t)]));

    // Entrada do hero: o único momento coreografado de verdade
    const heroH1 = document.querySelector(".hero h1");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".topo", { yPercent: -100, duration: .8 })
      .from(".palavra-gigante span", { yPercent: 105, duration: 1.4, ease: "power4.out" }, "-=.5")
      .from(".hero-figura img", { y: 80, opacity: 0, duration: 1.3 }, "-=1.1")
      .from(".hero .local", { x: -20, opacity: 0, duration: .6 }, "-=1.1")
      .from(palavras.get(heroH1), { yPercent: 110, duration: .9, stagger: .06 }, "-=1")
      .from(".hero-icones li", { scale: 0, duration: .5, stagger: .08, ease: "back.out(2)" }, "-=.5")
      .from(".hero-sub, .pilula", { y: 24, opacity: 0, duration: .7, stagger: .12 }, "-=.4")
      .from(".ponto i", { scale: 0, duration: .5, stagger: .18, ease: "back.out(3)" }, "-=.5")
      .fromTo(".ponto polyline", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .7, stagger: .18, ease: "power2.inOut" }, "<.15")
      .from(".ponto b", { x: -12, opacity: 0, duration: .6, stagger: .18 }, "<.35")
      .from(".hero-prova, .hero-rotulo", { opacity: 0, y: 12, duration: .7, stagger: .1 }, "-=.6");

    // Profundidade no hero: a palavra fica para trás, a aluna vem para frente
    gsap.to(".palavra-gigante", { yPercent: 35, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-figura", { yPercent: -6, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // Demais títulos: palavra por palavra ao rolar
    titulos.filter((t) => t !== heroH1).forEach((t) => {
      gsap.from(palavras.get(t), {
        yPercent: 110, duration: .8, ease: "power3.out", stagger: .06,
        scrollTrigger: { trigger: t, start: "top 85%" },
      });
    });

    // Fotos se revelam como cortina
    gsap.utils.toArray(".cortina-wrap .cortina").forEach((c) => {
      gsap.timeline({ scrollTrigger: { trigger: c, start: "top 82%" } })
        .fromTo(c, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut" })
        .from(c.querySelector("img"), { scale: 1.2, duration: 1.4, ease: "power2.out" }, "<");
    });

    // Cartões de modalidade viram como cartas
    ScrollTrigger.batch(".carta", {
      start: "top 85%",
      once: true,
      onEnter: (cartas) => gsap.fromTo(cartas,
        { rotationY: -100, opacity: 0, transformOrigin: "left center" },
        { rotationY: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: .15 }),
    });
    gsap.set(".carta", { opacity: 0 });

    // Abertura do Pilates: aluna entra rolando com a bola
    gsap.from(".pil-figura img", { x: 120, rotation: 6, opacity: 0, duration: 1.3, ease: "power3.out",
      scrollTrigger: { trigger: ".pil-abre", start: "top 75%" } });
    gsap.from(".tracinho, .pil-texto p, .btn-quadrado", { y: 20, opacity: 0, duration: .7, stagger: .1,
      scrollTrigger: { trigger: ".pil-abre", start: "top 75%" } });

    // Profundidade na foto da turma
    gsap.fromTo(".exp-foto img", { yPercent: -18 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: ".experience", start: "top bottom", end: "bottom top", scrub: true },
    });
    gsap.from(".exp-card", {
      y: 80, opacity: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: ".exp-card", start: "top 90%" },
    });

    // Tratamentos e frase final
    gsap.from(".trat-item h3, .trat-item p", {
      y: 20, opacity: 0, duration: .7, stagger: .08, ease: "power2.out",
      scrollTrigger: { trigger: ".trat", start: "top 70%" },
    });
    gsap.from(".galeria img", {
      x: 80, opacity: 0, duration: 1, stagger: .1, ease: "power3.out",
      scrollTrigger: { trigger: ".galeria", start: "top 85%" },
    });

    // Faixa de modalidades: anda sozinha e acelera com a rolagem
    const faixa = gsap.to(".faixa-trilho", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
    let volta;
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = Math.abs(self.getVelocity());
        const dir = self.direction;
        faixa.timeScale(dir * Math.min(1 + v / 250, 7));
        clearTimeout(volta);
        volta = setTimeout(() => gsap.to(faixa, { timeScale: dir, duration: .8, ease: "power2.out" }), 120);
      },
    });
  });

  // Números contam do zero (também com movimento reduzido mostram o valor final)
  const fmt = (n, dec, milhar) =>
    dec ? n.toFixed(dec).replace(".", ",") : milhar ? Math.round(n).toLocaleString("pt-BR") : Math.round(n);
  document.querySelectorAll(".contador").forEach((el) => {
    const alvo = +el.dataset.alvo, dec = +(el.dataset.decimais || 0), mil = !!el.dataset.milhar;
    const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzir) { el.textContent = fmt(alvo, dec, mil); return; }
    const o = { v: 0 };
    gsap.to(o, {
      v: alvo, duration: 2, ease: "power2.out",
      onUpdate: () => (el.textContent = fmt(o.v, dec, mil)),
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
} else {
  document.querySelectorAll(".contador").forEach((el) => {
    el.textContent = el.dataset.decimais ? (+el.dataset.alvo).toFixed(1).replace(".", ",") : (+el.dataset.alvo).toLocaleString("pt-BR");
  });
}
