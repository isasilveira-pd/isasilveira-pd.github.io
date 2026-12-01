# Portfólio — Isabela Silveira

Site estático (HTML + CSS + JS puro, sem build). Pronto para GitHub Pages.

## Ver localmente
    cd portfolio && python3 -m http.server 8000
Abra http://localhost:8000

## Estrutura
- index.html, sobre.html, case-*.html, 404.html
- assets/css/tokens.css: paleta, fontes, espaçamentos (edite aqui)
- assets/css/style.css: estilos; assets/js/main.js: animações, índice lateral do case

## Paleta e fonte
- Cores: `--palette-1..5` em tokens.css. Para testar outra, adicione um bloco `[data-palette="nome"]` e abra `?palette=nome`.
- Fonte: Outfit (Google Fonts). Alternativas: Jost, Urbanist, League Spartan. Troque o link nos HTML e `--font-display/--font-body`.

## Imagens (nome dos arquivos)
Cada espaço vazio mostra um rótulo com o nome esperado. Coloque os arquivos em:
- assets/img/biometria/ (hero.png, pilares-jornadas.png, ...)
- assets/img/payoffice/ (hero.png, mercado.png, webhook.png, ...)
- assets/img/accesspass/, assets/img/covers/ (biometria.jpg, payoffice.jpg, accesspass.jpg), assets/img/isabela.jpg

## Pendências
    grep -rn 'class="todo"' *.html
Substitua cada bloco tracejado pelo texto final e apague o bloco.

## Checklist de confidencialidade
- O repositório e o site do GitHub Pages são públicos.
- Sem nome de fabricante, cliente ou parceiro no case de biometria.
- Números (ex.: R$ 7.900) só com autorização da empresa.
- Sem telas com dados reais.

## Publicar no GitHub Pages
1. Crie o repositório `SEU-USUARIO.github.io` (URL fica https://SEU-USUARIO.github.io) ou outro nome (URL com /nome/).
2. No terminal, dentro da pasta:
       git init && git add . && git commit -m "Portfólio"
       git branch -M main
       git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
       git push -u origin main
3. No GitHub: Settings → Pages → Source: Deploy from a branch → main / (root) → Save.
4. Aguarde 1–2 min. Domínio próprio: Settings → Pages → Custom domain (e configure o DNS).
5. Em repositório de projeto, ajuste os caminhos absolutos do 404.html.
