# Portfolio · Isabela Silveira

Site do meu portfolio de Product Design, em português e inglês.

**No ar:** https://isasilveira-pd.github.io · **English:** https://isasilveira-pd.github.io/en/

Site estático (HTML, CSS e JavaScript puros), publicado com GitHub Pages. Não precisa de instalação nem de build.

## Páginas

| Página | Português | Inglês |
| --- | --- | --- |
| Home | `index.html` | `en/index.html` |
| Sobre | `sobre.html` | `en/sobre.html` |
| Case: verificação biométrica por palma | `case-biometria.html` | `en/case-biometria.html` |
| Case: Split SaaS | `case-split-saas.html` | `en/case-split-saas.html` |
| Página não encontrada | `404.html` | `404.html` (o idioma muda sozinho) |

`case-payoffice.html` só redireciona o endereço antigo para o case Split SaaS.

## Pastas

- `assets/css/portfolio.css`: cores, tipografia, espaçamentos e componentes. Os tokens ficam no começo do arquivo.
- `assets/js/portfolio.js`: menu, animações, vídeos e a demo da Palm.
- `assets/demo/split.html`: demo interativa "Aprove um split".
- `assets/img/` e `assets/video/`: imagens e vídeos. Quando a peça tem versão por idioma, o nome termina em `-pt` ou `-en`.
- `assets/fonts/`: Instrument Serif, Inter, JetBrains Mono e Archivo, servidas pelo próprio site.

Sobraram do site anterior e não aparecem mais nas páginas: `assets/css/style.css`, `assets/css/tokens.css`, `assets/js/main.js` e as pastas `accesspass`, `biometria`, `covers` e `payoffice` em `assets/img/`.

## Estatísticas

Google Analytics 4 (`G-H9TLDD67L6`), com a tag no `<head>` de cada página e os cliques no fim de `assets/js/portfolio.js`. Só mede em isasilveira-pd.github.io. Não grava cookies para visitantes do Reino Unido, Espaço Econômico Europeu e Suíça, e o rodapé traz a opção de não ser contado.

## Ver no computador

    python3 -m http.server 8000

Depois, abra http://localhost:8000

## Trocar uma imagem ou um vídeo

1. Salve o arquivo novo com o mesmo nome do atual, na mesma pasta.
2. Faça o commit e o push para a `main`. O GitHub Pages publica em alguns minutos.

## Antes de publicar

- O repositório e o site são públicos.
- Sem nome de fabricante, cliente ou parceiro no case de biometria.
- Números (ex.: R$ 7.900) só com autorização da empresa.
- Sem telas com dados reais.
