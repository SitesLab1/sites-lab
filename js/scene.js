/* ==========================================================================
   SITES LAB - cena 3D do fundo
   Uma Landing Page montada em camadas (topo, destaque, textos, cartões, botão).
   Conforme você rola, as camadas se separam no espaço. Perto do orçamento,
   elas se juntam de novo e o botão "recebe um clique".
   Usa a biblioteca three (carregada pelo importmap no index.html).
   Sem WebGL ou com "reduzir movimento", a cena não roda e o site mostra a
   imagem/vídeo do hero no lugar (veja "Reserva do hero" em js/main.js).
   Cores: vidro escuro com bordas azuis, como as imagens do site.
   ========================================================================== */
import * as THREE from "three";

const canvas = document.getElementById("scene");

(function iniciar() {
  if (!canvas) return;

  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ehCelular = () => window.innerWidth < 900;
  const desistir = () => {
    document.documentElement.classList.add("sem-3d");
    window.dispatchEvent(new Event("sem-3d"));
  };

  // Com "reduzir movimento" a cena não roda: fica a imagem parada do hero.
  if (reduzMovimento) { desistir(); return; }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    desistir();
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  /* ---------- Cores da marca (mesmas do css/style.css) ---------- */
  const AZUL = 0x1f4dff, AZUL_CLARO = 0x8fa6ff, FUNDO_CAMADA = 0x0c0f1c;

  /* ---------- Funções de ajuda ---------- */
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const suave = t => t * t * (3 - 2 * t);
  // Valor entre "paradas" (progresso -> valor), com suavização
  function amostra(paradas, p) {
    if (p <= paradas[0][0]) return paradas[0][1];
    for (let i = 1; i < paradas.length; i++) {
      if (p <= paradas[i][0]) {
        const [p0, v0] = paradas[i - 1], [p1, v1] = paradas[i];
        return lerp(v0, v1, suave((p - p0) / (p1 - p0)));
      }
    }
    return paradas[paradas.length - 1][1];
  }

  function retanguloArredondado(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    r = Math.min(r, w / 2, h / 2);
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  }

  // Cria uma "peça" (retângulo arredondado com contorno brilhante)
  function peca({ w, h, r = 0.06, cor = FUNDO_CAMADA, opacidade = 0.9, contorno = AZUL_CLARO, opContorno = 0.85, textura = null }) {
    const g = new THREE.ShapeGeometry(retanguloArredondado(w, h, r), 10);
    const m = new THREE.MeshBasicMaterial({ color: textura ? 0xffffff : cor, map: textura, transparent: true, opacity: opacidade, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(g, m);
    if (contorno !== null) {
      const l = new THREE.LineSegments(
        new THREE.EdgesGeometry(g),
        new THREE.LineBasicMaterial({ color: contorno, transparent: true, opacity: opContorno })
      );
      l.position.z = 0.002;
      mesh.add(l);
    }
    return mesh;
  }

  function texturaDegrade(c1, c2) {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 256, 128);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.fillRect(0, 0, 256, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  /* ---------- A página em camadas ---------- */
  const pagina = new THREE.Group();   // recebe posição, escala e rotação
  scene.add(pagina);
  const camadas = [];                 // cada camada: { grupo, indice }

  function novaCamada(indice) {
    const g = new THREE.Group();
    pagina.add(g);
    camadas.push({ grupo: g, indice, fase: Math.random() * Math.PI * 2 });
    return g;
  }

  // 0: base da página
  novaCamada(0).add(peca({ w: 2.7, h: 3.6, r: 0.12, cor: 0x07080f, opacidade: 0.82, contorno: AZUL, opContorno: 0.95 }));

  // 1: barra de topo (logo + menu)
  {
    const g = novaCamada(1);
    const barra = peca({ w: 2.46, h: 0.26, r: 0.07, cor: 0x15182a, opacidade: 0.9 });
    barra.position.y = 1.52; g.add(barra);
    const logo = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), new THREE.MeshBasicMaterial({ color: AZUL_CLARO }));
    logo.position.set(-1.05, 1.52, 0.003); g.add(logo);
    for (let i = 0; i < 3; i++) {
      const t = peca({ w: 0.28, h: 0.05, r: 0.02, cor: 0x9a9fb3, opacidade: 0.7, contorno: null });
      t.position.set(0.55 + i * 0.4, 1.52, 0.003); g.add(t);
    }
  }

  // 2: destaque (hero) com degradê azul
  {
    const g = novaCamada(2);
    const hero = peca({ w: 2.46, h: 1.08, r: 0.09, textura: texturaDegrade("#26294a", "#0d0f1c"), opacidade: 0.9, contorno: AZUL_CLARO });
    hero.position.y = 0.62; g.add(hero);
  }

  // 3: linhas de texto
  {
    const g = novaCamada(3);
    const larguras = [2.1, 1.7, 1.0];
    larguras.forEach((w, i) => {
      const l = peca({ w, h: 0.09, r: 0.03, cor: i === 0 ? 0xf3ede3 : 0x6b7088, opacidade: i === 0 ? 0.85 : 0.7, contorno: null });
      l.position.set(-1.23 + w / 2, -0.16 - i * 0.2, 0); g.add(l);
    });
  }

  // 4: cartões
  {
    const g = novaCamada(4);
    for (let i = 0; i < 3; i++) {
      const c = peca({ w: 0.74, h: 0.62, r: 0.07, cor: 0x141726, opacidade: 0.88 });
      c.position.set(-0.84 + i * 0.84, -0.92, 0); g.add(c);
    }
  }

  // 5: botão de chamada (brilha)
  const botao = novaCamada(5);
  const botaoMalha = peca({ w: 1.25, h: 0.3, r: 0.15, cor: AZUL, opacidade: 1, contorno: 0xcfdcff, opContorno: 0.9 });
  botaoMalha.position.y = -1.46; botao.add(botaoMalha);
  const brilho = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.2),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uCor: { value: new THREE.Color(AZUL) }, uForca: { value: 0.0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader: "uniform vec3 uCor; uniform float uForca; varying vec2 vUv; void main(){ float d=length((vUv-0.5)*vec2(1.0,2.2)); float a=pow(clamp(1.0-d*1.6,0.0,1.0),2.0); gl_FragColor=vec4(uCor*a*uForca,a*uForca); }"
    })
  );
  brilho.position.set(0, -1.46, -0.02); botao.add(brilho);

  // Anel do "clique" que sai do botão
  const anel = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 0.93, 64),
    new THREE.MeshBasicMaterial({ color: 0xcfdcff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
  );
  anel.position.set(0, -1.46, 0.02); anel.scale.set(1, 0.3, 1);
  botao.add(anel);

  /* ---------- Poeira de luz ao fundo ---------- */
  const QTD_POEIRA = ehCelular() ? 90 : 200; // poeira bem discreta
  const posPoeira = new Float32Array(QTD_POEIRA * 3);
  for (let i = 0; i < QTD_POEIRA; i++) {
    posPoeira[i * 3] = (Math.random() - 0.5) * 22;
    posPoeira[i * 3 + 1] = (Math.random() - 0.5) * 16;
    posPoeira[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
  }
  const geoPoeira = new THREE.BufferGeometry();
  geoPoeira.setAttribute("position", new THREE.BufferAttribute(posPoeira, 3));
  // Bolinha suave (sem isso, cada ponto de luz aparece como um quadradinho)
  const bolinha = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const poeira = new THREE.Points(geoPoeira, new THREE.PointsMaterial({
    color: 0x8fa6ff, size: 0.07, map: bolinha, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  scene.add(poeira);

  /* ---------- Roteiro da rolagem (progresso 0 a 1) ---------- */
  const PARADAS_X = [[0, 3.1], [0.18, -2.7], [0.42, 2.7], [0.7, -2.6], [0.88, 2.6], [1, 2.6]];
  const PARADAS_Y = [[0, 0.0], [0.18, 0.1], [0.42, -0.1], [0.7, 0.1], [1, 0.0]];
  const PARADAS_ESCALA = [[0, 0.78], [0.2, 0.82], [0.5, 0.88], [1, 0.92]];
  // 0 = página montada, 1 = camadas bem separadas
  const PARADAS_ABRE = [[0, 0.0], [0.06, 0.1], [0.22, 1.0], [0.62, 1.0], [0.8, 0.35], [0.9, 0.0], [1, 0.0]];
  // Opacidade do canvas: forte no início, discreta quando há muito texto
  const PARADAS_OPACIDADE = [[0, 1.0], [0.07, 0.5], [0.2, 0.34], [0.82, 0.34], [0.9, 0.6], [1, 0.6]];

  const mouse = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
  window.addEventListener("pointermove", e => {
    mouse.alvoX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.alvoY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const estado = { p: 0, x: PARADAS_X[0][1], y: 0, escala: 1, abre: 0, op: 1 };
  let pAlvo = 0, t = 0, ultimo = performance.now(), visivel = true;

  function lerProgresso() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pAlvo = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
  }

  function atualizar(dt, instantaneo) {
    const k = instantaneo ? 1 : Math.min(1, dt * 3.2);
    estado.p += (pAlvo - estado.p) * (instantaneo ? 1 : Math.min(1, dt * 4.5));
    const celular = ehCelular();
    const lateral = celular ? 0 : clamp(window.innerWidth / 1300, 0.55, 1);

    estado.x += ((celular ? 0 : amostra(PARADAS_X, estado.p) * lateral) - estado.x) * k;
    estado.y += ((celular ? 1.1 : amostra(PARADAS_Y, estado.p)) - estado.y) * k;
    estado.escala += ((amostra(PARADAS_ESCALA, estado.p) * (celular ? 0.7 : 1)) - estado.escala) * k;
    estado.abre += (amostra(PARADAS_ABRE, estado.p) - estado.abre) * k;
    estado.op += (amostra(PARADAS_OPACIDADE, estado.p) * (celular ? 0.45 : 1) - estado.op) * k;

    mouse.x += (mouse.alvoX - mouse.x) * Math.min(1, dt * 3);
    mouse.y += (mouse.alvoY - mouse.y) * Math.min(1, dt * 3);

    pagina.position.set(estado.x, estado.y, 0);
    pagina.scale.setScalar(estado.escala);
    // gira com a rolagem; bem de leve quando está montada
    pagina.rotation.y = -0.38 + estado.p * Math.PI * 1.1 * Math.max(estado.abre, 0.35) + mouse.x * 0.12;
    pagina.rotation.x = 0.12 + mouse.y * 0.06 + Math.sin(t * 0.5) * 0.015;

    // abre as camadas no eixo Z, com leve flutuação quando abertas
    camadas.forEach(c => {
      const alvoZ = (c.indice - 2.5) * 0.62 * estado.abre;
      c.grupo.position.z = alvoZ + Math.sin(t * 0.9 + c.fase) * 0.05 * estado.abre;
      c.grupo.position.y = Math.sin(t * 0.7 + c.fase) * 0.03 * estado.abre;
    });

    // botão pulsa; perto do fim "recebe um clique"
    const fimPag = clamp((estado.p - 0.86) / 0.1, 0, 1);
    brilho.material.uniforms.uForca.value = 0.35 + 0.25 * Math.sin(t * 2.2) + fimPag * 0.5;
    const ciclo = (t * 0.55) % 1;
    anel.material.opacity = fimPag * (1 - ciclo) * 0.9;
    const s = 1 + ciclo * 1.6;
    anel.scale.set(s, 0.3 * s, 1);

    poeira.rotation.y = t * 0.012 + estado.p * 0.6;
    poeira.position.y = estado.p * 1.6;

    canvas.style.opacity = estado.op.toFixed(3);
  }

  function ajustarTamanho() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function quadro(agora) {
    const dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora;
    t += dt;
    if (visivel && !document.hidden) {
      lerProgresso();
      atualizar(dt, false);
      renderer.render(scene, camera);
      canvas.dataset.ok = "1";
    }
    requestAnimationFrame(quadro);
  }

  ajustarTamanho();
  window.addEventListener("resize", ajustarTamanho, { passive: true });

  atualizar(0.016, true);
  requestAnimationFrame(quadro);
})();
