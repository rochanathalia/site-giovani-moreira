# Giovani Moreira | Montagem de Móveis e Marcenaria

Site de página única para apresentar o trabalho de Giovani Moreira, montador de móveis e marceneiro que atende Florianópolis, São José e Palhoça. O visitante conhece os serviços, vê o portfólio e envia um pedido de atendimento pelo WhatsApp.

## Recursos

- Layout adaptado para computador, tablet e celular
- Menu flutuante, que fica transparente ao rolar a página
- Portfólio com filtros por ambiente e foto ampliada
- Formulário que monta a mensagem e abre o WhatsApp, sem guardar dados no site
- Área para empresas parceiras, com botão de currículo
- Animações desativadas para quem usa a opção de reduzir movimento no sistema

## Tecnologias

HTML, CSS e JavaScript puros, sem instalação e sem etapa de build. A única dependência externa é a fonte [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk), carregada pelo Google Fonts.

## Como abrir

Abra o arquivo `index.html` no navegador. Depois de editar, atualize a página com `Ctrl + F5`.

## Estrutura

```text
site-giovani-moreira/
├── index.html              Conteúdo da página
├── css/
│   └── style.css           Cores, fontes, layout e responsividade
├── js/
│   └── script.js           Dados de contato, menu, portfólio e formulário
├── images/
│   ├── imagem_modelo.jpg   Foto da abertura e modelo do portfólio
│   ├── sobre.jpg           Foto da seção Sobre
│   ├── competencias.jpg    Foto da seção Competências
│   ├── servicos/           Fotos dos cartões de serviço
│   ├── empresas/           Fotos do público empresarial
│   ├── portfolio/          Fotos dos trabalhos realizados
│   ├── aneis.svg           Desenho de fundo do agendamento
│   ├── favicon.svg         Ícone da aba do navegador
│   └── whatsapp.svg        Botão fixo do WhatsApp
└── documentos/             Currículo em PDF
```

Os três arquivos de código são divididos em blocos com título. Para achar uma parte, use `Ctrl + F` e procure pelo nome, por exemplo `5. PORTFÓLIO`.

## Como editar

### Contatos e currículo

Ficam no início de `js/script.js`, no bloco `DADOS`:

| Campo | O que preencher |
| --- | --- |
| `whatsapp` | Só números, com 55 e DDD |
| `telefone` | O número como deve aparecer na tela |
| `cidade` | Região de atendimento |
| `email` | Enquanto estiver vazio, não aparece no site |
| `curriculo` | Caminho do PDF, como `documentos/curriculo-giovani-moreira.pdf`. Enquanto estiver vazio, o botão pede o currículo pelo WhatsApp |

A região de atendimento também aparece no título e na descrição da página, no início de `index.html`.

### Fotos do portfólio

1. Salve a foto em `images/portfolio/`, com nome simples, como `cozinha-1.jpg`.
2. Na seção `5. PORTFÓLIO` do `index.html`, troque o `src` da imagem pelo novo caminho.
3. Descreva a foto no `alt` e ajuste a legenda em `figcaption`.
4. Confira o `data-categoria`, que define o filtro: `cozinhas`, `quartos`, `escritorios` ou `outros`.

O primeiro trabalho aparece em destaque, então use nele a melhor foto. Para incluir mais trabalhos, copie um bloco `<figure>` inteiro.

### Demais fotos

Salve a nova foto com o mesmo nome e no mesmo lugar da atual. Para não perder qualidade nem pesar a página, use tamanhos próximos destes:

| Foto | Tamanho em pixels |
| --- | --- |
| `sobre.jpg` | 800 × 1000 |
| `servicos/*.jpg` | 720 × 450 |
| `empresas/*.jpg` | 560 × 785 |

Troque `imagem_modelo.jpg` só depois de preencher o portfólio, porque os dois usam o mesmo arquivo.

### Serviços

O nome do serviço aparece em dois lugares do `index.html`, que precisam estar iguais: no `data-servico` do cartão e no `value` da opção do formulário. É isso que deixa o serviço já marcado quando o visitante clica em "Agendar".

### Cores e fontes

Ficam no primeiro bloco de `css/style.css`. Para trocar a fonte, mude também o link do Google Fonts no início do `index.html`.

## Antes de publicar

- [ ] Confirmar o número do WhatsApp
- [ ] Adicionar o currículo em PDF
- [ ] Colocar as fotos reais do portfólio
- [ ] Trocar as fotos provisórias das outras seções
- [ ] Revisar os textos com o Giovani
- [ ] Enviar um pedido de teste pelo formulário

## Publicação

O site funciona em qualquer hospedagem de páginas estáticas. Envie todos os arquivos mantendo as pastas como estão, com o `index.html` na pasta principal.

## Créditos

Desenvolvido por Nathalia Rocha.
