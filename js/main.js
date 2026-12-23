/* ==========================================================================
   SITES LAB - comportamento do site
   ========================================================================== */

/* ---------- CONFIGURAÇÃO (edite só aqui) ---------- */
const CONFIG = {
  // Links do Instagram. Se mudar o perfil, troque aqui e também no index.html (atributo href).
  instagramDirect: "https://ig.me/m/sites_lab01",
  instagramProfile: "https://www.instagram.com/sites_lab01/",

  // HORÁRIO DE ATENDIMENTO (horário de Brasília).
  // Formato "HH:MM". Quando mudar, troque aqui E o texto do topo (hero), da seção de redes sociais (#contato) e do rodapé no index.html.
  horarios: {
    semana: { inicio: "16:00", fim: "21:00" },      // segunda a sexta
    sabado: { inicio: "14:30", fim: "21:00" }       // sábado (domingo: sem atendimento)
  },

  // PROJETOS JÁ FEITOS (só projetos reais de clientes, só fatos reais).
  // Site de marca inventada: pôr demo: true. Ele vai para a área "Sites de demonstração", nunca para a de clientes.
  // Para adicionar um projeto, copie um bloco inteiro { ... }, cole abaixo do último e troque os dados.
  // - imagemPc: print do computador (16:9). imagemCelular: print do celular (opcional).
  // - fatos: frases curtas sobre o que a página tem de verdade.
  projetos: [
    {
      nome: "ALT Labs",
      tipo: "Laboratório de logos e identidades visuais",
      descricao: "Landing page para um estúdio que cria logos e identidades visuais completas, da ideia ao último detalhe da embalagem.",
      fatos: ["Serviços", "Galeria de trabalhos com filtro", "Processo em duas etapas", "Contato pelo Instagram"],
      endereco: "siteslab1.github.io/Alt-Labs-Site",
      link: "https://siteslab1.github.io/Alt-Labs-Site/",
      imagemPc: "assets/img/projetos/alt-labs-desktop",      // sem o "-800.webp" do final
      imagemPagina: "assets/img/projetos/alt-labs-pagina.webp",      // página inteira, aparece com o mouse em cima (opcional)
      imagemCelular: "assets/img/projetos/alt-labs-mobile"   // sem o "-390.webp" do final
    },
    {
      demo: true,
      nome: "Lambuza Açaí",
      tipo: "Açaíteria fictícia",
      descricao: "Dá para montar o copo, ver o preço mudar na hora e escolher por tamanho ou por quilo. É uma demonstração: nenhum pedido é enviado.",
      fatos: ["Vídeo no topo", "Monte seu açaí com preço na hora", "Venda por tamanho ou por quilo", "Animações na rolagem"],
      endereco: "siteslab1.github.io/lambuza-acai",
      link: "https://siteslab1.github.io/lambuza-acai/",
      imagemPc: "assets/img/projetos/lambuza-acai-desktop",
      imagemPagina: "assets/img/projetos/lambuza-acai-pagina.webp",
      imagemCelular: "assets/img/projetos/lambuza-acai-mobile"
    }
  ],

  // AVALIAÇÕES REAIS E AUTORIZADAS pelo cliente. Nunca invente. Quando receber uma pelo Instagram, copie aqui.
  // Exemplo: { nome: "Nome do cliente", negocio: "Nome do negócio", nota: 5, texto: "Texto do depoimento." },
  avaliacoes: [
    {
      nome: "Alt Labs", negocio: "@altlabs_design", nota: 5,
      texto: "Profissionais de excelência, muito cuidadosos, talentosos e atenciosos super indico!",
      imagem: "assets/img/avaliacao-alt-labs.webp"   // print da avaliação enviada pelo cliente (autorizou exibir)
    }
  ]
};

const root = document.documentElement;
root.classList.remove("no-js");
root.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Links do Instagram vindos da configuração ---------- */
document.querySelectorAll("[data-ig='direct']").forEach(a => (a.href = CONFIG.instagramDirect));
document.querySelectorAll("[data-ig='profile']").forEach(a => (a.href = CONFIG.instagramProfile));

/* ---------- Ano no rodapé ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Escapa texto antes de colocar na página (segurança) ---------- */
// Escapa texto antes de entrar em innerHTML. Links só aceitam https:// (bloqueia javascript:).
function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Portfólio (montado a partir de CONFIG.projetos) ---------- */
(function portfolio() {
  const lista = document.getElementById("projetos-lista");
  if (!lista) return;
  const cartao = p => {
    const pc = esc(p.imagemPc);
    const cel = p.imagemCelular ? esc(p.imagemCelular) : "";
    const link = p.link && /^https:\/\//i.test(p.link) ? esc(p.link) : "";
    return (
      '<article class="project" data-tipo="' + (p.demo ? "autoral" : "cliente") + '">' +
        '<div class="project-media">' +
          '<div class="browser">' +
            '<div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>' + esc(p.endereco || "") + "</span></div>" +
            '<div class="browser-view"' + (p.imagemPagina ? ' data-pagina="' + esc(p.imagemPagina) + '"' : "") + ">" +
              '<img src="' + pc + '-800.webp" srcset="' + pc + "-800.webp 800w, " + pc + '-1400.webp 1400w" sizes="(max-width: 1023px) 80vw, 480px" ' +
                'alt="Página inicial do site ' + esc(p.nome) + ' no computador" width="1400" height="788" loading="lazy" decoding="async">' +
            "</div>" +
          "</div>" +
          (cel ? '<div class="phone"><img src="' + cel + '-390.webp" srcset="' + cel + "-390.webp 390w, " + cel + '-780.webp 780w" sizes="(max-width: 767px) 24vw, 130px" ' +
            'alt="Página inicial do site ' + esc(p.nome) + ' no celular" width="780" height="1688" loading="lazy" decoding="async"></div>' : "") +
        "</div>" +
        '<div class="project-info">' +
          '<span class="selo ' + (p.demo ? "selo-autoral" : "selo-cliente") + '">' + (p.demo ? "Projeto autoral, marca fictícia" : "Cliente") + "</span>" +
          "<h3>" + esc(p.nome) + "</h3>" +
          '<p><strong>' + esc(p.tipo) + ".</strong> " + esc(p.descricao) + "</p>" +
          (link ? '<a class="btn btn-secondary" href="' + link + '" target="_blank" rel="noopener noreferrer" aria-label="Ver o site da ' + esc(p.nome) + ' (abre em outra aba)">' +
            '<span class="btn-label">Ver o site</span><span class="btn-icon"><svg class="up" aria-hidden="true"><use href="#i-external"/></svg></span></a>' : "") +
        "</div>" +
      "</article>"
    );
  };
  lista.insertAdjacentHTML("afterbegin", CONFIG.projetos.map(cartao).join(""));
  const cartoes = [...lista.querySelectorAll(".project")];

  // Filtro: Todos, Clientes, Projetos autorais
  const filtro = document.getElementById("portfolio-filtro");
  const aviso = document.getElementById("portfolio-aviso");
  const ajustar = () => lista.classList.toggle("impar", cartoes.filter(c => !c.hidden).length % 2 === 1);
  ajustar();
  if (filtro) {
    filtro.hidden = false;
    filtro.addEventListener("click", e => {
      const botao = e.target.closest("button");
      if (!botao || botao.getAttribute("aria-pressed") === "true") return;
      filtro.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === botao)));
      const tipo = botao.dataset.filtro;
      cartoes.forEach(c => (c.hidden = tipo !== "todos" && c.dataset.tipo !== tipo));
      ajustar();
      const n = cartoes.filter(c => !c.hidden).length;
      if (aviso) aviso.textContent = n + (n === 1 ? " projeto na tela" : " projetos na tela");
      if (!reduceMotion) [...lista.children].filter(c => !c.hidden).forEach((c, i) => c.animate(
        [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
        { duration: 260, delay: i * 50, easing: "cubic-bezier(.23,1,.32,1)", fill: "backwards" }));
    });
  }

  // Com o mouse em cima, a página inteira do projeto desce dentro da tela (a imagem só baixa nessa hora)
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    cartoes.forEach(c => {
      const tela = c.querySelector("[data-pagina]");
      if (!tela) return;
      let img;
      c.addEventListener("pointerenter", () => {
        if (!img) {
          img = new Image();
          img.alt = ""; img.className = "pagina"; img.decoding = "async";
          img.addEventListener("load", () => { tela.append(img); void img.offsetHeight; if (c.matches(":hover")) descer(); });
          img.src = tela.dataset.pagina;
        } else descer();
      });
      c.addEventListener("pointerleave", () => { if (img) { img.style.transitionDuration = ".7s"; img.style.transform = "none"; } });
      function descer() {
        const sobra = img.offsetHeight - tela.offsetHeight;
        if (sobra <= 0) return;
        img.style.transitionDuration = Math.min(9, sobra / 170) + "s";
        img.style.transform = "translateY(-" + sobra + "px)";
      }
    });
  }
})();

/* ---------- Depoimentos (só aparecem quando houver avaliações reais) ---------- */
function estrelas(n) {
  let h = '<span class="rating" role="img" aria-label="Nota ' + n + ' de 5">';
  for (let i = 1; i <= 5; i++) h += '<svg aria-hidden="true" class="' + (i <= n ? "" : "off") + '"><use href="#i-star"/></svg>';
  return h + "</span>";
}
(function avaliacoes() {
  const lista = document.getElementById("avaliacoes-lista");
  const vazio = document.getElementById("avaliacoes-vazio");
  if (!lista || !CONFIG.avaliacoes.length) return;
  const itens = CONFIG.avaliacoes;
  const media = itens.reduce((t, a) => t + a.nota, 0) / itens.length;
  lista.innerHTML = itens.map(a =>
    a.imagem
      ? '<figure class="review review-print"><img src="' + esc(a.imagem) + '" width="800" height="567" loading="lazy" decoding="async" alt="Avaliação de ' + esc(a.nome) + ", nota " + a.nota + " de 5: " + esc(a.texto) + '"></figure>'
      : '<figure class="card review">' + estrelas(a.nota) +
        "<blockquote>&ldquo;" + esc(a.texto) + "&rdquo;</blockquote>" +
        "<figcaption><strong>" + esc(a.nome) + "</strong>" + (a.negocio ? "<br>" + esc(a.negocio) : "") + "</figcaption></figure>"
  ).join("");
  lista.insertAdjacentHTML("beforebegin", '<p class="rating-summary"><strong>' + media.toFixed(1).replace(".", ",") + "</strong> de 5, com base em " + itens.length + (itens.length === 1 ? " avaliação" : " avaliações") + "</p>");
  lista.hidden = false;
  if (vazio) vazio.hidden = true;
})();

/* ---------- Menu: hambúrguer no celular e tablet ---------- */
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("menu");

function setMenu(open) {
  if (!toggle || !nav) return;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}
if (toggle && nav) {
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1023) setMenu(false); }, { passive: true });
}

/* ---------- Cabeçalho com fundo ao rolar + botão flutuante ---------- */
const fabs = document.querySelectorAll(".fab");
function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("scrolled", y > 10);
  fabs.forEach(f => f.classList.toggle("show", y > 600));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Destaca no menu a seção atual ---------- */
const links = [...document.querySelectorAll(".nav-list a[href^='#']")];
const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = "#" + entry.target.id;
      links.forEach(a => {
        const active = a.getAttribute("href") === id;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" }); // a seção que cruza o meio da tela
  sections.forEach(s => spy.observe(s));
}

/* ---------- Títulos revelados palavra por palavra ----------
   O texto completo fica no aria-label, para o leitor de tela ler a frase inteira. */
document.querySelectorAll("[data-split]").forEach(el => {
  el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          const s = document.createElement("span");
          s.textContent = part;
          s.style.transitionDelay = (i++ * 60) + "ms";
          w.appendChild(s);
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        walk(n);
      }
    });
  };
  walk(el);
});

/* ---------- Animações de entrada ao rolar ---------- */
const animados = document.querySelectorAll(".reveal, [data-split], .wordmark");
if ("IntersectionObserver" in window && !reduceMotion) {
  // cartões que aparecem juntos entram um depois do outro
  document.querySelectorAll(".defs, .signs, .steps, .plans").forEach(grupo => {
    [...grupo.querySelectorAll(".reveal")].forEach((el, n) => (el.style.transitionDelay = (n * 80) + "ms"));
  });
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  animados.forEach(el => io.observe(el));
} else {
  animados.forEach(el => el.classList.add("visible"));
}

/* ---------- Paralaxe leve nas imagens soltas (no máximo 30px) ---------- */
(function paralaxe() {
  const els = [...document.querySelectorAll("[data-parallax]")];
  if (!els.length || reduceMotion) return;
  let pedido = false;
  function mover() {
    pedido = false;
    if (window.innerWidth < 1024) { els.forEach(el => (el.style.transform = "")); return; }
    const h = window.innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > h) return;
      const centro = (r.top + r.height / 2 - h / 2) / h; // -1 a 1
      el.style.transform = "translateY(" + (centro * -30).toFixed(1) + "px)";
    });
  }
  window.addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(mover); } }, { passive: true });
  window.addEventListener("resize", mover, { passive: true });
  mover();
})();

/* ---------- Status de atendimento (horário de Brasília) ---------- */
(function atendimento() {
  const el = document.getElementById("hours-status");
  if (!el) return; // se der qualquer problema, o texto fixo do HTML continua valendo
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    if (get("weekday") === "Sun") {
      el.querySelector(".status-text").textContent = "Domingo não há atendimento. Voltamos segunda, a partir das " + CONFIG.horarios.semana.inicio.replace(":", "h").replace("h00", "h") + ".";
      el.querySelector(".dot").classList.add("off");
      return;
    }
    const sabado = get("weekday") === "Sat";
    const now = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
    const faixa = sabado ? CONFIG.horarios.sabado : CONFIG.horarios.semana;
    const startStr = faixa.inicio;
    const [h, m] = startStr.split(":").map(Number);
    const [hf, mf] = faixa.fim.split(":").map(Number);
    const started = now >= h * 60 + m;
    const ended = now >= hf * 60 + mf;
    const dot = el.querySelector(".dot");
    const text = el.querySelector(".status-text");
    if (started && !ended) {
      text.textContent = "Estamos atendendo agora, até as " + faixa.fim.replace(":", "h").replace("h00", "h") + ". Pode chamar!";
      dot.classList.remove("off");
    } else if (ended) {
      text.textContent = "O atendimento de hoje terminou. Deixe sua mensagem e respondemos amanhã.";
      dot.classList.add("off");
    } else {
      text.textContent = "Hoje respondemos a partir das " + startStr.replace(":", "h").replace("h00", "h") + ".";
      dot.classList.add("off");
    }
  } catch (err) {
    /* mantém o texto fixo */
  }
})();

/* ---------- Formulário de avaliação ----------
   Não existe servidor: a avaliação é copiada e o direct do Instagram abre para a pessoa colar e enviar. */
(function formAvaliacao() {
  const form = document.getElementById("form-avaliacao");
  const msg = document.getElementById("av-msg");
  if (!form || !msg) return;
  const mostrar = (texto, tipo) => { msg.textContent = texto; msg.className = "rate-msg " + tipo; };

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const nota = form.querySelector("input[name='nota']:checked");
    const nome = form.nome.value.trim();
    const texto = form.texto.value.trim();
    if (!nota) { mostrar("Escolha uma nota de 1 a 5 estrelas.", "erro"); return; }
    if (!texto) { mostrar("Escreva um comentário curto sobre o projeto.", "erro"); form.texto.focus(); return; }

    const mensagem = "Avaliação Sites Lab\nNota: " + nota.value + "/5\nNome: " + (nome || "Prefiro não informar") + "\nComentário: " + texto + "\nAutorizo exibir no site.";
    let copiou = false;
    try { await navigator.clipboard.writeText(mensagem); copiou = true; } catch (err) { /* sem permissão de copiar */ }

    window.open(CONFIG.instagramDirect, "_blank", "noopener");
    mostrar(copiou
      ? "Avaliação copiada! No direct que abriu, cole a mensagem e envie. Obrigado!"
      : "O direct abriu. Copie o texto abaixo, cole na conversa e envie:\n" + mensagem, "ok");
    msg.style.whiteSpace = "pre-line";
  });
})();

/* ---------- Palco dos passos (Como funciona) ----------
   O vídeo tem 16 s, 4 capítulos de 4 s (conversa, briefing, criação, entrega).
   Quando um passo fica no meio da tela, o vídeo toca o capítulo dele e para no fim.
   Com "reduzir movimento" o vídeo não toca: aparece só a imagem parada. */
(function palcoDosPassos() {
  const v = document.querySelector("[data-steps-video]");
  const passos = [...document.querySelectorAll(".steps .step")];
  if (!v || !passos.length) return;
  const CAP = 4; // segundos por capítulo
  let atual = -1, fim = 0, rodando = false;

  const marcar = i => passos.forEach((p, k) => p.classList.toggle("active", k === i));
  marcar(0);

  function vigiar() {
    if (v.currentTime >= fim - 0.06) { v.pause(); rodando = false; return; }
    requestAnimationFrame(vigiar);
  }
  function tocar(i) {
    if (i === atual) return;
    atual = i; marcar(i);
    if (reduceMotion || !v.src) return;
    const inicio = i * CAP; fim = inicio + CAP;
    // seguindo a ordem, o capítulo começa onde o anterior terminou: só pula se vier de outro lugar
    if (Math.abs(v.currentTime - inicio) > 0.25) v.currentTime = inicio;
    v.play().then(() => { if (!rodando) { rodando = true; requestAnimationFrame(vigiar); } }).catch(() => {});
  }

  if (!("IntersectionObserver" in window)) return;
  let carregado = false;
  new IntersectionObserver((entradas, obs) => {
    if (entradas.some(e => e.isIntersecting) && !carregado) {
      carregado = true;
      if (!reduceMotion && !(navigator.connection || {}).saveData) {
        v.src = window.innerWidth < 768 ? v.dataset.srcSmall : v.dataset.srcLarge;
        v.load();
      }
      obs.disconnect();
    }
  }, { rootMargin: "600px 0px" }).observe(v);

  // Escolhe o passo cujo centro está mais perto do meio da tela. Funciona igual ao descer e ao subir
  // (antes, subindo rápido, o navegador avisava vários passos de uma vez e o vídeo pulava o do meio).
  const palco = document.querySelector(".journey-layout");
  let pedido = false;
  function escolher() {
    pedido = false;
    if (!palco) return;
    const r = palco.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return; // seção fora da tela
    const meio = window.innerHeight / 2;
    let melhor = 0, menor = Infinity;
    passos.forEach((p, k) => {
      const b = p.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - meio);
      if (d < menor) { menor = d; melhor = k; }
    });
    tocar(melhor);
  }
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(escolher); } };
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir, { passive: true });
  pedir();
})();

/* ---------- Vídeo 3D do hero ----------
   O site não usa mais a cena three.js ao vivo: o vídeo é o elemento 3D do hero.
   A página já nasce com a classe "sem-3d", que mostra o vídeo.
   Com "reduzir movimento" ou economia de dados fica só a imagem parada (capa do vídeo);
   nos outros casos o vídeo toca em loop e pausa quando sai da tela. */
function iniciarReservaHero() {
  const v = document.querySelector("[data-hero-video]");
  if (!v || v.dataset.iniciado) return;
  v.dataset.iniciado = "1";
  const celular = window.innerWidth < 768; // no celular: versão vertical (4:5), com capa própria
  if (celular && v.dataset.posterSmall) v.poster = v.dataset.posterSmall;
  const conn = navigator.connection || {};
  if (reduceMotion || conn.saveData) return;
  v.src = celular ? v.dataset.srcSmall : v.dataset.srcLarge;
  if (!("IntersectionObserver" in window)) { v.play().catch(() => {}); return; }
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) v.play().catch(() => { /* o navegador pode bloquear; a capa continua */ });
      else v.pause();
    });
  }).observe(v);
}
function semCena() {
  root.classList.add("sem-3d");
  const cena = document.getElementById("scene");
  if (cena) cena.remove();
  iniciarReservaHero();
}
window.addEventListener("sem-3d", semCena);
if (root.classList.contains("sem-3d")) semCena();
window.addEventListener("load", () => {
  setTimeout(() => {
    const cena = document.getElementById("scene");
    if (cena && !cena.dataset.ok) semCena();
  }, 4000);
});
