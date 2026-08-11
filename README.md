# Duartes Beauty — site institucional

Site estático (HTML + CSS + JavaScript puro, sem build tool, sem framework),
em 5 páginas.

## Estrutura de pastas

```
duartes-beauty/
├── index.html          → Início (com vídeo de apresentação em loop)
├── servicos.html       → Serviços (com subserviços e link de portfólio em PDF)
├── cursos.html         → Cursos
├── contatos.html        → Contatos
├── endereco.html        → Endereço (mapa incorporado + link "Abrir no Google Maps")
├── css/
│   └── styles.css      → todo o CSS (tokens de cor/fonte no topo, depois por seção)
├── js/
│   └── script.js       → header sticky, menu mobile, scroll reveal, carrossel
├── assets/
│   ├── images/         → fotos, logo e poster do vídeo (hoje com placeholders .svg)
│   ├── videos/
│   │   └── hero.mp4    → vídeo de apresentação (hoje é um placeholder mudo)
│   └── icons/
│       └── favicon.svg
├── robots.txt
├── .gitignore
└── README.md
```

Todas as páginas reaproveitam o mesmo `css/styles.css` e `js/script.js` — dá
pra criar novas páginas copiando a estrutura do `<header>`/`<footer>` de
qualquer uma delas.

## O que ainda é placeholder e precisa ser trocado

Cada um dos itens abaixo tem um comentário `<!-- EDITE AQUI -->` no HTML
correspondente, pra ser fácil de achar:

1. **Logo** — `assets/images/logo.svg` é um rascunho. Troque pela logo real
   (pode ser `.svg`, `.png` ou `.webp` — só ajustar a extensão no `src` do
   `<img class="logo__image">` em todas as páginas). Se a logo real tiver
   proporção muito diferente, ajuste a altura em `.logo__image` no CSS.
2. **Fotos** em `assets/images/` (equipe e categorias) — hoje são placeholders
   verdes com o nome escrito. Troque pelas fotos reais, mantendo os nomes de
   arquivo (ou atualize os `src`). Comprima antes de subir (ex.:
   [squoosh.app](https://squoosh.app)) para o site carregar rápido.
3. **Vídeo de apresentação** (`index.html`) — `assets/videos/hero.mp4` é um
   placeholder mudo de 6 segundos em loop. Troque pelo vídeo real (mantenha o
   mesmo nome de arquivo, ou atualize o `src` da tag `<source>`). Ele já está
   configurado como player contínuo (`autoplay muted loop playsinline`) — não
   precisa clicar em play, e por isso o vídeo real também precisa estar mudo
   ou ter o áudio como algo secundário, já que os navegadores só permitem
   autoplay em vídeos sem som. `assets/images/video-poster.svg` é a imagem
   mostrada enquanto o vídeo carrega — pode trocar por um frame do vídeo real.
4. **Instagram** — o link `https://instagram.com/SEU-PERFIL-AQUI` aparece em
   `index.html` e `contatos.html` — troque pelo perfil real. As 6 imagens
   `instagram-post*.svg` na home também são placeholder; troque pelas
   publicações reais (ou pelas mesmas fotos que vocês já usam no Instagram).
5. **Portfólio em PDF** (`servicos.html`) — cada um dos 5 serviços tem um
   botão "Ver portfólio (PDF)" apontando para um link de exemplo
   (`PORTFOLIO-PDF-SOBRANCELHAS-AQUI`, `PORTFOLIO-PDF-CILIOS-AQUI`, etc.).
   Troque cada um pelo link real do PDF correspondente.
6. **Cursos** (`cursos.html`) — são 3: Design de Sobrancelhas, Epilação
   Egípcia e Limpeza de Pele. Falta só a carga horária, a descrição final e
   o valor de cada um — hoje estão com texto de exemplo.
7. **Contato** (`contatos.html`) — endereço já está certo, mas o WhatsApp e
   o horário de atendimento ainda são fictícios. Troque pelos dados reais.
8. **Unhas** — foi adicionada como categoria nova em `servicos.html`, mas
   sem subserviços detalhados (não foi especificado o que incluir). Se quiser,
   adicione um bloco `<details>` igual ao de Sobrancelhas/Pele com a lista.
9. **`robots.txt`** — troque `SEU-DOMINIO-AQUI` pelo domínio real depois de
   escolher onde hospedar.

## Sobre o mapa em `endereco.html`

O mapa usa `https://www.google.com/maps?q=ENDEREÇO&output=embed` dentro de um
`<iframe>` — funciona sem precisar de chave de API nem cadastro no Google
Cloud, e é gratuito. A limitação é que ele busca o endereço por texto (não
usa as coordenadas exatas do link que você me passou), então se o pin não
cair 100% no lugar certo, é só ajustar o texto do endereço na URL do `src`
do iframe.

Se um dia quiser o mapa "oficial" (mais estável a longo prazo, com estilo
customizável), a alternativa é a [Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started)
do Google — gratuita até um volume alto de acessos, mas exige criar uma
chave de API no Google Cloud Console.

O botão "Abrir no Google Maps" já usa o link exato que você mandou
(`maps.app.goo.gl/o3FUh2aGc7i3r8di7`), então esse aponta certinho pro pin
real, mesmo que o mapinha incorporado use o endereço em texto.

## Como publicar de graça e com segurança

Ver instruções detalhadas na conversa — resumo: GitHub Pages, Netlify ou
Cloudflare Pages, todos gratuitos e com certificado SSL automático.
