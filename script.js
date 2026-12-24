(() => {
  const C = window.CONTEUDO || (typeof CONTEUDO !== "undefined" ? CONTEUDO : null);
  if (!C) return;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const novo = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const imagem = (src, alt, preguica = true) => { const i = novo("img"); i.src = src; i.alt = alt; if (preguica) i.loading = "lazy"; i.decoding = "async"; return i; };
  const estrela = () => { const d = novo("span", "vazio"); d.innerHTML = '<svg class="st"><use href="#estrela"/></svg>'; return d; };

  $$("[data-zap]").forEach(a => { a.href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(a.dataset.zap)}`; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-insta]").forEach(a => { a.href = `https://www.instagram.com/${C.instagram}`; a.textContent = "@" + C.instagram; });
  if (C.logo) $("[data-logo]").replaceChildren(imagem(C.logo, "Nalu Rigobello", false));

  $$("[data-foto]").forEach(f => {
    const src = C.fotos[f.dataset.foto];
    if (src) f.append(imagem(src, "Nalu Rigobello, " + f.dataset.rotulo.replace(/\s*\(.*\)/, ""), f.dataset.foto !== "hero"));
    else { const v = estrela(); v.append(novo("small", "", f.dataset.rotulo)); f.append(v); }
  });

  /* portfólio */
  const nomes = { todos: "tudo", audiovisual: "audiovisual", storymaking: "storymaking", fotografia: "fotografia", criativos: "projetos criativos", bastidores: "bastidores" };
  const galeria = $("#galeria"), visor = $("#visor"), palco = $(".palco", visor);
  C.projetos.forEach(p => {
    const b = novo("button", `obra ${p.formato}`); b.type = "button"; b.dataset.cat = p.categoria;
    const q = novo("span", "quadro");
    if (p.capa) q.append(imagem(p.capa, p.titulo || nomes[p.categoria]));
    else { const v = estrela(); v.append(novo("small", "", p.formato === "vertical" ? "espaço para vídeo 9:16" : "espaço para imagem")); q.append(v); }
    if (p.video) q.append(novo("span", "play", "assistir ▸"));
    b.append(q, novo("span", "nome", p.titulo || "em breve"), novo("span", "cat", nomes[p.categoria] + (p.cliente ? " · " + p.cliente : "")));
    b.addEventListener("click", () => {
      palco.className = `palco ${p.formato}`;
      if (p.video) {
        const v = novo("video"); v.src = p.video; v.controls = true; v.playsInline = true; v.preload = "metadata"; if (p.capa) v.poster = p.capa;
        palco.replaceChildren(v); v.play().catch(() => {});
      } else if (p.capa) palco.replaceChildren(imagem(p.capa, p.titulo, false));
      else { const v = estrela(); v.append(novo("small", "", "seu vídeo ou foto aparece aqui")); palco.replaceChildren(v); }
      $("h3", visor).textContent = p.titulo || "em breve";
      $(".quem", visor).textContent = nomes[p.categoria] + (p.cliente ? " · " + p.cliente : "");
      $(".desc", visor).textContent = p.descricao;
      visor.showModal();
    });
    galeria.append(b);
  });
  const filtros = $(".filtros");
  Object.entries(nomes).forEach(([id, nome]) => {
    const b = novo("button", "", nome); b.type = "button"; b.setAttribute("aria-pressed", id === "todos");
    b.addEventListener("click", () => {
      $$("button", filtros).forEach(x => x.setAttribute("aria-pressed", x === b));
      $$(".obra", galeria).forEach(o => o.hidden = id !== "todos" && o.dataset.cat !== id);
    });
    filtros.append(b);
  });
  $(".fecha", visor).addEventListener("click", () => visor.close());
  visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });
  visor.addEventListener("close", () => palco.replaceChildren());

  /* investimento e depoimentos */
  if (!C.investimento.mostrar) $("#investimento").remove();
  else C.investimento.itens.forEach(i => { const li = novo("li"); li.append(novo("span", "", i.servico), novo("b", "", i.preco || "sob consulta")); $("#precos").append(li); });
  const falas = $("#falas");
  if (!C.depoimentos.length) falas.append(novo("p", "espera", "Em breve, as palavras de quem viveu essa experiência."));
  else C.depoimentos.forEach(d => { if (d.imagem) { const i = imagem(d.imagem, "Mensagem de cliente: " + d.texto, true); i.className = "print"; falas.append(i); return; } const q = novo("blockquote"); q.append(novo("p", "", `“${d.texto}”`), novo("cite", "", [d.nome, d.marca].filter(Boolean).join(", "))); falas.append(q); });

  /* menu */
  const abre = $(".abre");
  const menu = aberto => { document.body.classList.toggle("menu-aberto", aberto); abre.setAttribute("aria-expanded", aberto); abre.setAttribute("aria-label", aberto ? "fechar menu" : "abrir menu"); };
  abre.addEventListener("click", () => menu(abre.getAttribute("aria-expanded") !== "true"));
  $$("#menu a").forEach(a => a.addEventListener("click", () => menu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

  /* animação suave na rolagem */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("surge"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rev, h2").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) io.observe(el); });
  }
  const flutua = $(".flutua");
  if ("IntersectionObserver" in window) {
    const visiveis = new Set();
    const io2 = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)); flutua.classList.toggle("some", visiveis.size > 0); });
    [$(".hero .acoes"), $(".hero-texto"), $("#contato .botao")].forEach(el => io2.observe(el));
  }

  /* páginas internas */
  const site = $("#site"), paginas = $$(".pagina");
  let atual = null;
  const rota = () => {
    const nova = paginas.find(p => "#" + p.id === location.hash) || null;
    $$("video").forEach(v => v.pause());
    paginas.forEach(p => p.hidden = p !== nova); site.hidden = !!nova;
    if (nova) scrollTo({ top: 0, behavior: "instant" });
    else if (atual) $(location.hash || "#inicio")?.scrollIntoView({ behavior: "instant" });
    atual = nova;
  };
  addEventListener("hashchange", rota); rota();
  paginas.forEach(p => $$("video", p).forEach(v => v.addEventListener("play", () => $$("video", p).forEach(o => o !== v && o.pause()))));
})();
