# Graph Report - sites-lab  (2026-11-27)

## Corpus Check
- 7 files · ~7,769 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 123 nodes · 128 edges · 23 communities (16 shown, 7 thin omitted)
- Extraction: 76% EXTRACTED · 24% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Landing page e arquivos de apoio
- Projetos e interações (main.js)
- Cena 3D (scene.js)
- Imagens: faixa e hero
- Imagens: 404, contato e passos
- Imagem: passo 3 criação
- Imagem: passo 1 conversa
- ALT Labs desktop
- Marca e redes sociais
- ALT Labs mobile
- Imagens: passos 1 a 4
- Imagem: fundo da jornada
- Imagem: landing page
- Imagem: passo 2 briefing
- Ícones: logo Apple
- Estilo visual neon
- Imagem: site ruim
- Ícone 512px
- Instagram e logo
- ALT Labs desktop 800
- ALT Labs mobile 390
- Ícone 192px
- Estilo dos passos

## God Nodes (most connected - your core abstractions)
1. `index.html (landing page)` - 18 edges
2. `README Sites Lab` - 7 edges
3. `Instagram @site_selling (canal único de contato)` - 5 edges
4. `Preço a partir de R$ 300` - 5 edges
5. `Dark background neon blue glass visual style` - 5 edges
6. `Dark desk scene: laptop showing code editor and website wireframe` - 5 edges
7. `Seção Início (hero)` - 4 edges
8. `Seção Projetos e depoimentos` - 4 edges
9. `Dark glass with blue neon visual style` - 4 edges
10. `Glowing blue glass browser window with chat bubbles (3D render, dark background)` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Sites Lab logo: white browser window with blue S ribbon on black (apple touch icon)` --semantically_similar_to--> `Sites Lab logo icon: white browser window with blue S ribbon on black (512px)`  [INFERRED] [semantically similar]
  apple-touch-icon.png → assets/icon.png
- `Proximo projeto: row of five glowing glass browser windows, middle one empty highlighted (your project next)` --semantically_similar_to--> `Dark background neon blue glass visual style`  [INFERRED] [semantically similar]
  assets/img/proximo-projeto-1400.webp → assets/img/404-600.webp
- `32px favicon of the blue S logo mark` --conceptually_related_to--> `Sites Lab logo: blue S with browser window, tagline Crie Conecte Cresça`  [INFERRED]
  favicon-32.png → assets/logo.png
- `Cracked dark glass slab with website wireframe and cursor (bad site metaphor)` --semantically_similar_to--> `Cracked dark glass slab with website wireframe and cursor (600px variant)`  [INFERRED] [semantically similar]
  assets/img/site-ruim-1000.webp → assets/img/site-ruim-600.webp
- `Hero: layered glass website windows with blue button on black (dark glassmorphism)` --semantically_similar_to--> `Hero 960px variant`  [INFERRED] [semantically similar]
  assets/img/hero-1600.webp → assets/img/hero-960.webp

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Seções da landing page em ordem** — index_hero, index_marquee, index_landing_page, index_seu_site, index_como_funciona, index_projetos, index_servicos, index_duvidas, index_contato, index_footer [EXTRACTED 1.00]
- **Lugares onde o preço R$ 300 aparece** — index_hero, index_como_funciona, index_servicos, index_duvidas, index_jsonld, concept_preco_300 [EXTRACTED 1.00]
- **Crie / Conecte / Cresca band images** — img_faixa_crie, img_faixa_conecte, img_faixa_cresca [INFERRED 0.85]
- **Four-step process illustrations (conversa, briefing, criacao, entrega)** — img_passo_1_conversa, img_passo_2_briefing, img_passo_3_criacao, img_passo_4_entrega [INFERRED 0.85]
- **Neon blue glass illustration set** — img_assets_img_404_600, img_assets_img_contato, img_assets_img_em_breve_1000 [INFERRED 0.85]
- **Design and build tools for site creation** — assets_img_passo_3_criacao_800_code_editor, assets_img_passo_3_criacao_800_website_wireframe, assets_img_passo_3_criacao_800_color_swatches, assets_img_passo_3_criacao_800_graphics_tablet [INFERRED 0.75]

## Communities (23 total, 7 thin omitted)

### Community 0 - "Landing page e arquivos de apoio"
Cohesion: 0.15
Nodes (19): 404.html (página não encontrada), Instagram @site_selling (canal único de contato), Preço a partir de R$ 300, Fallback: vídeo/imagem sem WebGL ou com reduzir movimento, Endereço siteslab1.github.io/sites-lab, sitemap.xml, css/style.css, index.html (landing page) (+11 more)

### Community 1 - "Projetos e interações (main.js)"
Cohesion: 0.11
Nodes (14): Projeto ALT Labs (cliente), Formulário de avaliação (envio via Instagram), Seção Projetos e depoimentos, animados, CONFIG, fab, header, iniciarReservaHero() (+6 more)

### Community 2 - "Cena 3D (scene.js)"
Cohesion: 0.21
Nodes (8): three.js 0.160.0 (unpkg), amostra(), atualizar(), canvas, lerProgresso(), peca(), quadro(), retanguloArredondado()

### Community 3 - "Imagens: faixa e hero"
Cohesion: 0.29
Nodes (8): Hero 960px variant, Em breve: placeholder glass card with clock icon (dark blue neon), Faixa Conecte: glass phone linked by glowing line to chat bubble, Faixa Cresca: ascending glass bars, last one glowing blue (growth), Faixa Crie: notebook with website wireframe sketch, sticky notes, laptop, Crie, Conecte, Cresca three-step band series, Dark glass with blue neon visual style, Hero: layered glass website windows with blue button on black (dark glassmorphism)

### Community 4 - "Imagens: 404, contato e passos"
Cohesion: 0.29
Nodes (7): 404 error illustration: glowing blue glass browser window with broken image icon and cracked 404 digits, Contact section hero: neon blue glass bar chart with growth arrow, receipt with check, dollar coins, Contact hero 960px variant (growth chart, receipt, coins), Em breve (coming soon) card: glowing glass panel with clock icon and loading dots, Passo 4 Entrega: neon blue glowing laptop with checkmark (delivery step illustration), Proximo projeto: row of five glowing glass browser windows, middle one empty highlighted (your project next), Dark background neon blue glass visual style

### Community 5 - "Imagem: passo 3 criação"
Cohesion: 0.40
Nodes (6): Code editor on laptop screen, Color palette swatches (black, greys, blue), Step 3 - Creation (design and build the site), Graphics tablet with stylus, Dark desk scene: laptop showing code editor and website wireframe, Glowing blue website wireframe (browser window, image placeholder, three cards)

### Community 6 - "Imagem: passo 1 conversa"
Cohesion: 0.40
Nodes (5): Client and team message bubbles (grey and blue), Glowing blue glass browser window with chat bubbles (3D render, dark background), Code tag icon (</>), Step 1: initial conversation turns into a website (concept), User avatar icon

### Community 7 - "ALT Labs desktop"
Cohesion: 0.40
Nodes (5): Botoes laranja 'Fale com a gente' e contorno 'Ver trabalhos', Titulo 'Marcas que ficam na memoria' em serifa preta, Print desktop do site ALT Labs (hero), Barra de navegacao com logo ALT Labs, links e botao azul 'Fale com a gente', Formas organicas e padroes abstratos coloridos (azul, laranja, terracota) em fundo creme

### Community 8 - "Marca e redes sociais"
Cohesion: 0.40
Nodes (5): Five glowing glass browser windows with center one highlighted blue (next project placeholder), Sites Lab logo: blue S with browser window, tagline Crie Conecte Cresça, Open Graph social preview: logo beside glass website layers on black with blue glow, 32px favicon of the blue S logo mark, Sites Lab dark and electric blue brand identity

### Community 9 - "ALT Labs mobile"
Cohesion: 0.50
Nodes (4): Decorative abstract shapes: striped blob and blue/orange arch, Headline 'Marcas que ficam na memória.' with logo/identity design copy and orange and outlined CTA buttons, ALT Labs mobile hero screenshot (780px), ALT Labs serif logo in rounded white square

### Community 10 - "Imagens: passos 1 a 4"
Cohesion: 0.50
Nodes (4): Passo 1 Conversa: glowing blue browser window with chat bubbles, user avatar and code icon, Passo 2 Briefing: glowing blue clipboard with checklist and pen, Passo 3 Criacao: laptop with code and website wireframe, color swatches, pen tablet, coffee and plant, Passo 4 Entrega: glowing blue laptop with check mark circle on screen

### Community 11 - "Imagem: fundo da jornada"
Cohesion: 0.67
Nodes (3): Jornada section background: dark navy abstract with glowing blue neon edges, Dark navy to black gradient with blue glow palette, empty center for overlaid content, Rounded glowing blue neon panel outlines in top-left and bottom-right corners

### Community 12 - "Imagem: landing page"
Cohesion: 0.67
Nodes (3): Dark futuristic style with blue neon glow and reflective base, Translucent glass panel with six website wireframe cards, glowing blue edges, dark background, Six browser-window wireframe cards (hero blocks, charts, text lines, buttons, three-column tiles) in a 2x3 grid

### Community 13 - "Imagem: passo 2 briefing"
Cohesion: 0.67
Nodes (3): Checklist with three ticked boxes, Glowing blue neon clipboard illustration with three checked items and a pen (briefing step), Dark background with blue neon glass 3D style

### Community 14 - "Ícones: logo Apple"
Cohesion: 0.67
Nodes (3): Sites Lab logo: white browser window with blue S ribbon on black (apple touch icon), Sites Lab logo icon: white browser window with blue S ribbon on black (512px), Sites Lab brand mark (S + browser window)

### Community 15 - "Estilo visual neon"
Cohesion: 0.67
Nodes (3): Dark blue neon glassmorphism visual style, Dark navy abstract background with glowing blue neon curved edges (journey section), 3D glass panel with six glowing blue website wireframes (landing page illustration)

## Knowledge Gaps
- **52 isolated node(s):** `Seção O que é uma Landing Page`, `Faixa Crie Conecte Cresça`, `Seção Seu site está te custando clientes`, `Projeto ALT Labs (cliente)`, `Passo 1 Conversa: glowing blue browser window with chat bubbles, user avatar and code icon` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 72 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html (landing page)` connect `Landing page e arquivos de apoio` to `Projetos e interações (main.js)`, `Cena 3D (scene.js)`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Dark background neon blue glass visual style` (e.g. with `404 error illustration: glowing blue glass browser window with broken image icon and cracked 404 digits` and `Contact section hero: neon blue glass bar chart with growth arrow, receipt with check, dollar coins`) actually correct?**
  _`Dark background neon blue glass visual style` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Seção O que é uma Landing Page`, `Faixa Crie Conecte Cresça`, `Seção Seu site está te custando clientes` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Projetos e interações (main.js)` be split into smaller, more focused modules?**
  _Cohesion score 0.11052631578947368 - nodes in this community are weakly interconnected._
- **Why does `README Sites Lab` connect `Landing page e arquivos de apoio` to `Projetos e interações (main.js)`, `Cena 3D (scene.js)`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `Seção Projetos e depoimentos` connect `Projetos e interações (main.js)` to `Landing page e arquivos de apoio`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._