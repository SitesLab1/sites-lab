# Graph Report - sites-lab  (2026-11-28)

## Corpus Check
- 2 files · ~6,926 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 1, .css 1, .ico 1)

## Summary
- 93 nodes · 97 edges · 20 communities (13 shown, 7 thin omitted)
- Extraction: 75% EXTRACTED · 25% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Projetos e interações (main.js)
- Landing page: venda e contato
- three.js 0.160.0 (unpkg)
- Imagens: faixa e hero
- Imagens: 404, contato e passos
- README Sites Lab
- Seção Projetos e depoimentos
- Marca e redes sociais
- Ícones: logo Apple
- Imagem: site ruim
- Instagram e logo
- ALT Labs desktop
- Ícone 192px
- Estilo dos passos
- Cracked dark glass slab with website wireframe and cursor (600px variant)
- Sites Lab app icon 512px (blue S monogram with browser window on black)
- Instagram profile screenshot of Sites Lab (site_selling): logo, bio, link to site
- ALT Labs desktop homepage screenshot (800px variant)
- ALT Labs mobile homepage screenshot (390px)
- Sites Lab app icon 192px (blue S monogram with browser window on black)

## God Nodes (most connected - your core abstractions)
1. `index.html (landing page)` - 17 edges
2. `README Sites Lab` - 6 edges
3. `Instagram @site_selling (canal único de contato)` - 5 edges
4. `Preço a partir de R$ 300` - 5 edges
5. `Seção Início (hero)` - 4 edges
6. `Seção Projetos e depoimentos` - 4 edges
7. `Dark glass with blue neon visual style` - 4 edges
8. `Dark background neon blue glass visual style` - 4 edges
9. `Print desktop do site ALT Labs (hero)` - 4 edges
10. `tocar()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Sites Lab logo: white browser window with blue S ribbon on black (apple touch icon)` --semantically_similar_to--> `Sites Lab logo icon: white browser window with blue S ribbon on black (512px)`  [INFERRED] [semantically similar]
  apple-touch-icon.png → assets/icon.png
- `32px favicon of the blue S logo mark` --conceptually_related_to--> `Sites Lab logo: blue S with browser window, tagline Crie Conecte Cresça`  [INFERRED]
  favicon-32.png → assets/logo.png
- `index.html (landing page)` --references--> `Endereço siteslab1.github.io/sites-lab`  [EXTRACTED]
  index.html → README.md
- `Cracked dark glass slab with website wireframe and cursor (bad site metaphor)` --semantically_similar_to--> `Cracked dark glass slab with website wireframe and cursor (600px variant)`  [INFERRED] [semantically similar]
  assets/img/site-ruim-1000.webp → assets/img/site-ruim-600.webp
- `Proximo projeto: row of five glowing glass browser windows, middle one empty highlighted (your project next)` --semantically_similar_to--> `Dark background neon blue glass visual style`  [INFERRED] [semantically similar]
  assets/img/proximo-projeto-1400.webp → assets/img/404-600.webp

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Seções da landing page em ordem** — index_hero, index_marquee, index_landing_page, index_seu_site, index_como_funciona, index_projetos, index_servicos, index_duvidas, index_contato, index_footer [EXTRACTED 1.00]
- **Lugares onde o preço R$ 300 aparece** — index_hero, index_como_funciona, index_servicos, index_duvidas, index_jsonld, concept_preco_300 [EXTRACTED 1.00]
- **Crie / Conecte / Cresca band images** — img_faixa_crie, img_faixa_conecte, img_faixa_cresca [INFERRED 0.85]
- **Neon blue glass illustration set** — img_assets_img_404_600, img_assets_img_contato, img_assets_img_em_breve_1000 [INFERRED 0.85]

## Communities (20 total, 7 thin omitted)

### Community 0 - "Projetos e interações (main.js)"
Cohesion: 0.20
Nodes (14): Instagram @site_selling (canal único de contato), Preço a partir de R$ 300, Fallback: vídeo/imagem sem WebGL ou com reduzir movimento, index.html (landing page), Seção Como funciona (4 passos), Seção Redes sociais (#contato) e horário, Seção Dúvidas frequentes (FAQ), Rodapé (+6 more)

### Community 1 - "Landing page: venda e contato"
Cohesion: 0.12
Nodes (14): animados, CONFIG, escolher(), fab, header, iniciarReservaHero(), links, nav (+6 more)

### Community 3 - "Imagens: faixa e hero"
Cohesion: 0.33
Nodes (7): Em breve: placeholder glass card with clock icon (dark blue neon), Faixa Conecte: glass phone linked by glowing line to chat bubble, Faixa Cresca: ascending glass bars, last one glowing blue (growth), Faixa Crie: notebook with website wireframe sketch, sticky notes, laptop, Crie, Conecte, Cresca three-step band series, Dark glass with blue neon visual style, Hero: layered glass website windows with blue button on black (dark glassmorphism)

### Community 4 - "Imagens: 404, contato e passos"
Cohesion: 0.33
Nodes (6): 404 error illustration: glowing blue glass browser window with broken image icon and cracked 404 digits, Contact section hero: neon blue glass bar chart with growth arrow, receipt with check, dollar coins, Contact hero 960px variant (growth chart, receipt, coins), Em breve (coming soon) card: glowing glass panel with clock icon and loading dots, Proximo projeto: row of five glowing glass browser windows, middle one empty highlighted (your project next), Dark background neon blue glass visual style

### Community 5 - "README Sites Lab"
Cohesion: 0.47
Nodes (5): 404.html (página não encontrada), Endereço siteslab1.github.io/sites-lab, sitemap.xml, css/style.css, README Sites Lab

### Community 6 - "Seção Projetos e depoimentos"
Cohesion: 0.67
Nodes (3): Projeto ALT Labs (cliente), Formulário de avaliação (envio via Instagram), Seção Projetos e depoimentos

### Community 7 - "Marca e redes sociais"
Cohesion: 0.40
Nodes (5): Botoes laranja 'Fale com a gente' e contorno 'Ver trabalhos', Titulo 'Marcas que ficam na memoria' em serifa preta, Print desktop do site ALT Labs (hero), Barra de navegacao com logo ALT Labs, links e botao azul 'Fale com a gente', Formas organicas e padroes abstratos coloridos (azul, laranja, terracota) em fundo creme

### Community 8 - "Ícones: logo Apple"
Cohesion: 0.40
Nodes (5): Five glowing glass browser windows with center one highlighted blue (next project placeholder), Sites Lab logo: blue S with browser window, tagline Crie Conecte Cresça, Open Graph social preview: logo beside glass website layers on black with blue glow, 32px favicon of the blue S logo mark, Sites Lab dark and electric blue brand identity

### Community 9 - "Imagem: site ruim"
Cohesion: 0.50
Nodes (4): Decorative abstract shapes: striped blob and blue/orange arch, Headline 'Marcas que ficam na memória.' with logo/identity design copy and orange and outlined CTA buttons, ALT Labs mobile hero screenshot (780px), ALT Labs serif logo in rounded white square

### Community 11 - "Instagram e logo"
Cohesion: 0.67
Nodes (3): Jornada section background: dark navy abstract with glowing blue neon edges, Dark navy to black gradient with blue glow palette, empty center for overlaid content, Rounded glowing blue neon panel outlines in top-left and bottom-right corners

### Community 12 - "ALT Labs desktop"
Cohesion: 0.67
Nodes (3): Dark futuristic style with blue neon glow and reflective base, Translucent glass panel with six website wireframe cards, glowing blue edges, dark background, Six browser-window wireframe cards (hero blocks, charts, text lines, buttons, three-column tiles) in a 2x3 grid

### Community 14 - "Ícone 192px"
Cohesion: 0.67
Nodes (3): Sites Lab logo: white browser window with blue S ribbon on black (apple touch icon), Sites Lab logo icon: white browser window with blue S ribbon on black (512px), Sites Lab brand mark (S + browser window)

### Community 15 - "Estilo dos passos"
Cohesion: 0.67
Nodes (3): Dark blue neon glassmorphism visual style, Dark navy abstract background with glowing blue neon curved edges (journey section), 3D glass panel with six glowing blue website wireframes (landing page illustration)

## Knowledge Gaps
- **40 isolated node(s):** `Fallback: vídeo/imagem sem WebGL ou com reduzir movimento`, `Seção O que é uma Landing Page`, `Faixa Crie Conecte Cresça`, `Seção Seu site está te custando clientes`, `Projeto ALT Labs (cliente)` (+35 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 55 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html (landing page)` connect `Projetos e interações (main.js)` to `Landing page: venda e contato`, `README Sites Lab`, `Seção Projetos e depoimentos`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **What connects `Fallback: vídeo/imagem sem WebGL ou com reduzir movimento`, `Seção O que é uma Landing Page`, `Faixa Crie Conecte Cresça` to the rest of the system?**
  _40 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing page: venda e contato` be split into smaller, more focused modules?**
  _Cohesion score 0.11578947368421053 - nodes in this community are weakly interconnected._
- **Why does `README Sites Lab` connect `README Sites Lab` to `Projetos e interações (main.js)`, `Landing page: venda e contato`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._