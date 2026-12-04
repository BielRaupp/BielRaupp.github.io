# SitePortifolio

Meu portfólio pessoal como desenvolvedor de **sites e sistemas** para pequenos negócios.
Site de uma página só, feito com **HTML, CSS e JavaScript puro**, sem framework e sem etapa de build.

> 🔗 **Site no ar:** _[link a confirmar]_

---

## ✨ O que tem no site

- **Tela de abertura** curta (~1s), que pode ser pulada com um clique ou uma tecla
- **Topo** com título, um botão para pedir orçamento no WhatsApp e ilustração
- **Serviços:** site profissional, página de vendas e sistema sob medida
- **Projetos:** 3 projetos reais com links para o site e o código
- **Sobre mim** e **chamada final** para contato
- Menu que aparece ao rolar a página, com versão para celular
- Seções que aparecem suavemente conforme a rolagem
- Responsivo (testado de 375px a 1440px) e navegável pelo teclado
- Respeita a opção "reduzir animações" do sistema

## 🎨 Visual

Direção **editorial**: fundo carvão com granulado sutil, uma única cor de destaque e muito respiro.

| Item | Escolha |
|---|---|
| Títulos | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) |
| Texto | [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) |
| Fundo | `#1A1A1A` |
| Destaque | definido em `--accent`, no começo do `CSS/style.css` |
| Ícones | SVG monoline (estilo Tabler) |

As duas fontes vêm do Google Fonts e são livres para uso comercial (licença SIL OFL).

## 🗂️ Estrutura

```
SitePortifolio/
├── index.html          # a página
├── CSS/
│   └── style.css       # todo o visual (cores e fontes no topo, em :root)
├── Js/
│   └── script.js       # abertura, menu, animação das seções
└── assets/
    ├── avatar-cartoon.webp            # ilustração do topo
    ├── foto.jpg                       # foto do "Sobre mim"
    ├── projeto-aniversario-laura.png  # print do projeto principal
    ├── projeto-apiflask.svg           # imagem ilustrativa
    └── projeto-scout.svg              # imagem ilustrativa
```

## ▶️ Como rodar

Não precisa instalar nada.

**Opção 1:** dê dois cliques no `index.html`.

**Opção 2 (recomendada):** rode um servidor local na pasta do projeto:

```bash
python -m http.server 5500
```

E abra <http://localhost:5500>.

## 🚀 Como publicar

O site é estático, então funciona em qualquer hospedagem gratuita:

- **GitHub Pages:** *Settings → Pages → Branch: `main` / pasta `/ (root)`*
- **Netlify:** arraste a pasta do projeto em <https://app.netlify.com/drop>

## ✏️ Como editar

- **Cores e fontes:** variáveis no começo do `CSS/style.css` (`--bg`, `--text`, `--accent`, `--font-title`, `--font-body`)
- **Textos:** direto no `index.html`
- **Projetos:** cada projeto é um bloco `<article class="project">` ou `<a class="project">` na seção `#projetos` do `index.html`. Troque o título, a descrição, as tecnologias, os links e a imagem em `assets/`.

## 📂 Projetos em destaque

| Projeto | Descrição | Links |
|---|---|---|
| **Site de aniversário com mural ao vivo** | Convidados mandam fotos, vídeos e recados pelo QR code; tudo vai para um mural ao vivo e para o Google Drive | [Site](https://aniversariolaura-k9x4.netlify.app/) · [Código](https://github.com/Ginkazin/aniversariolaura) |
| **ApiFlask** | API REST de usuários e endereços com login JWT, rate limiting e Swagger | [Código](https://github.com/Ginkazin/ApiFlask) |
| **Scout** _(em desenvolvimento)_ | SaaS de monitoramento de servidores e bancos de dados | [Código](https://github.com/Ginkazin/Scout) |

## 📬 Contato

- E-mail: [dev.raupp@gmail.com](mailto:dev.raupp@gmail.com)
- WhatsApp: pelo botão no site

---

Feito por **Raupp**.
