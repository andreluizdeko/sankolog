# SankoLog — Site Institucional

Site institucional da SankoLog, soluções logísticas B2B.

## Stack

- HTML5 semântico + CSS3 + JavaScript puro
- Zero dependências externas (sem Node, React, Bootstrap, Tailwind, etc.)
- Funciona copiando os arquivos para qualquer hospedagem estática (Hostinger)

## Estrutura de Arquivos

```
/
├── index.html              # Página principal (única)
├── sitemap.xml             # Sitemap para SEO
├── .htaccess               # Configuração do servidor Apache (gzip, cache, segurança)
│
├── css/
│   └── estilo.css          # Único arquivo de estilo (~1300 linhas)
│
├── js/
│   └── main.js             # Comportamento do site (scroll, menu, animações, injeção)
│
├── dados/
│   ├── config.js           # Dados mutáveis (telefone, WhatsApp, redes sociais, CNPJ)
│   └── conteudo.js         # Todos os textos do site organizados por seção
│
├── fonts/                  # Fontes (Inter woff2) — adicionar antes do deploy
├── imagens/                # Imagens do site — adicionar antes do deploy
├── favicon/                # Favicons — adicionar antes do deploy
└── README.md
```

## Como Editar Textos

Todos os textos do site estão em **`dados/conteudo.js`**, organizados por seção. Basta alterar o valor entre aspas e subir o arquivo.

```js
// Exemplo: alterar o título do Hero
hero: {
  title: "Novo título aqui",
  // ...
}
```

## Como Alterar Dados de Contato

Em **`dados/config.js`**:

- `telefone`: formato "(41) 99579-7212"
- `whatsapp`: apenas dígitos com código do país (ex: 5541995797212)
- `email`: e-mail de contato
- `endereco`: texto do endereço
- `cnpj`: incluir o prefixo "CNPJ: " (ex: "CNPJ: 00.000.000/0001-00")
- Redes sociais: URLs completas
- `msg_whatsapp`: mensagens pré-definidas para botões de WhatsApp

## Como Funciona a Injeção de Conteúdo

1. O HTML possui atributos `data-content="secao.chave"` nos elementos de texto
2. O JavaScript lê `dados/conteudo.js` e substitui o texto de cada elemento pelo valor correspondente
3. Se o JavaScript não carregar (raro), o texto original do HTML aparece como fallback
4. Atributos `data-config` funcionam de forma análoga para `dados/config.js`

Para navegação e rodapé, use:
- `data-content-nav`: gera a lista de links do menu
- `data-content-col` + `data-content-links`: gera colunas do footer
- `data-content-tags`: injeta tags nos cards de serviços
- `data-wpp`: atualiza links do WhatsApp com base nas mensagens do config.js

## Ordem de Carregamento dos Scripts

```html
<script src="dados/config.js" defer></script>
<script src="dados/conteudo.js" defer></script>
<script src="js/main.js" defer></script>
```

`config.js` deve sempre vir antes de `conteudo.js`, que deve vir antes de `main.js`.

## Antes do Deploy

- [ ] Adicionar fontes em `fonts/` (Inter Regular, SemiBold, Bold em woff2)
- [ ] Adicionar imagens em `imagens/` (banner-hero.webp, sobre.jpg, logo.svg, ícones, fotos de frota/serviços)
- [ ] Adicionar favicons em `favicon/` (favicon.ico, favicon.svg, apple-touch-icon.png)
- [ ] Atualizar `dados/config.js` com CNPJ real
- [ ] Verificar `dados/conteudo.js` e ajustar textos se necessário

## Atalhos de Manutenção

- Alterar cor principal: variável `--color-primary` no início de `css/estilo.css`
- Adicionar seção: criar o HTML em `index.html`, adicionar os textos em `dados/conteudo.js`, estilizar em `css/estilo.css`
