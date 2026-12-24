# Identidade do blog: Daniel Moura

Especificação para evoluir o site existente. Não é um redesign: a home atual é a base.

## 1. Conceito

**A ilustração é o gráfico.** Recife e a Caatinga dão o conteúdo; a influência japonesa dá o modo de compor.

| Referência | Papel | Como aparece | Evitar |
|---|---|---|---|
| Ecobrutalismo | Dominante | Estrutura à mostra: chão, vão e massa de traços, com o dado sustentando o desenho | Textura de concreto; vigas pretas; planta como enfeite |
| Influência japonesa | Estrutural | Intervalo (*ma*), assimetria, estação, desgaste | Kanji decorativo, carimbo, enso, torii, bambu |
| Calm / poetic computing | Acento | Informação periférica e lenta | Animação que disputa atenção, estética de terminal |
| Solarpunk | Ética | Site leve, durável, aberto | Cidade verde futurista |

Sapporo pode ser assunto de post, mas não é eixo da marca.

Em conflito, vence a redução. A textura de concreto foi testada na abertura dos posts e descartada pelo autor em 22/12/2026: o brutalismo está na forma, não no material. As vigas grossas de `ink` que vieram depois também foram descartadas por ele no mesmo dia.

## 2. Cor

Os valores vivem em `blog/styles/light.scss` e `blog/styles/dark.scss`, e **o código prevalece**. O R e o JavaScript leem dali. Para recalcular os contrastes e procurar cor solta, rodar `Rscript _R/check_tokens.R` dentro de `blog/`.

| Token | Claro | Night | Função |
|---|---|---|---|
| `paper` | `#E8E8E2` | `#15191A` | Fundo |
| `ink` | `#181B1B` | `#E4E6DF` | Texto e traço de dado |
| `ink-muted` | `#505653` | `#A3ABA6` | Data e metadado |
| `concrete` | `#969893` | `#3E4443` | Fios, fundo de código e barra da marca, sempre liso |
| `sun` | `#D4461B` | `#EE6A38` | Formas e destaques sobre `paper` |
| `sun-text` | `#B03510` | `#EE6A38` | Laranja em texto e link |
| `leaf` | `#125210` | `#A5D08C` | O que fica na página; segundo destaque de gráfico |

O fundo de código e os fios são misturas de `concrete` com `paper`, sem cor própria.

Contraste (WCAG 2.x):

| Par | Claro | Night | Uso |
|---|---|---|---|
| `ink` / `paper` | 14.1 | 14.1 | Livre |
| `ink` / `concrete` | 5.9 | 7.9 | Livre |
| `ink-muted` / `paper` | 6.1 | 7.5 | Livre |
| `sun` / `paper` | 3.6 | 5.7 | No claro, só forma ou texto grande |
| `sun-text` / `paper` | 5.1 | 5.7 | Texto normal |
| `sun-text` / fundo de código | 4.6 | 5.4 | Texto normal |
| `leaf` / `paper` | 7.62 | 10.12 | Livre |

Nenhum dado é desenhado sobre `concrete`.

Laranja e verde lado a lado são um par crítico para daltônicos. Os tons atuais mantêm distância de 8 ou mais em OKLab, conferida por `check_tokens.R`; ainda assim, cada destaque leva rótulo direto.

Os dois modos seguem os mesmos limites: 4.5:1 para texto normal e 3:1 para forma informativa.

### Gramática

- **Preto** = dado.
- **Laranja** = "vá por aqui": leva para fora da página (fontes, outros posts) ou marca o destaque do gráfico.
- **Verde** = "está aqui": o que fica na página (figuras, equações, notas, seção atual) e o segundo destaque do gráfico.
- **Chão** = estrutura: um traço de pincel fino, aberto onde nasce uma planta. Está nas ilustrações da home e no rodapé. Seções e tabelas usam um fio de 2 px.

## 3. Laranja em links e referências

Se todo link for laranja, nenhum é destaque. Os níveis:

| Tipo | Tratamento |
|---|---|
| Link externo comum | Texto `ink`, sublinhado fino `ink` |
| Outro post do blog | Texto `ink`, sublinhado `sun` de 2 px |
| Figura, tabela ou equação da página | Texto `ink`, sublinhado `leaf` de 2 px |
| Nota | Número em `leaf` |

Nenhuma passagem de texto leva barra colorida ao lado (testado e descartado pelo autor em 22/12/2026).

- Referência bibliográfica: número em `sun-text`, com a nota na margem (ou ao fim, em tela estreita).
- Hover e foco: texto em `sun-text`; foco com contorno visível.
- O link deve continuar reconhecível sem cor, por isso o sublinhado é obrigatório.

## 4. Marca: a planta na junta

Três elementos: linha horizontal (concreto), traço de pincel que nasce dela, ponto laranja.

**Escolhida: Mandacaru.** Os desenhos ficam em `blog/_brand/`; `Rscript _R/brand_page.R`, dentro de `blog/`, gera o favicon e a página de comparação. A marca aparece na aba do navegador; no cabeçalho fica só o nome.

Entregar três variações que difiram na estrutura, não em detalhe:

1. **Broto:** traço único e curvo, ponto na extremidade.
2. **Mandacaru:** haste com um só braço, ponto atrás ou ao lado.
3. **Curva:** o traço é uma curva de acumulação, e o ponto marca a observação.

Requisitos:

- SVG desenhado à mão no código, sem fonte embutida e sem filtro.
- Versão completa e versão simplificada para 16 px.
- Versão em uma cor.
- Página de comparação com 16, 32, 64 e 256 px, em fundo claro e escuro, ao lado do nome.

## 5. Caatingas e estações

A paisagem do topo varia em duas dimensões:

- **Tipo de caatinga** define a estrutura: silhuetas, densidade, chão.
- **Estado fenológico** define a aparência: com folha, sem folha, em flor.

O tipo muda devagar (por exemplo, um por mês ou por série de posts). O estado segue o calendário **daquele tipo**, porque o regime de chuva não é o mesmo em toda a Caatinga. Um calendário único para todos seria erro factual.

Ponto de partida para os tipos: as oito ecorregiões de Velloso, Sampaio e Pareyn (2002): Complexo de Campo Maior, Complexo Ibiapaba-Araripe, Depressão Sertaneja Setentrional, Planalto da Borborema, Depressão Sertaneja Meridional, Dunas do São Francisco, Complexo da Chapada Diamantina e Raso da Catarina. **Conferir lista e grafia na fonte antes de publicar.**

Começar com três tipos bem contrastantes. Expandir só depois que o sistema estiver estável.

Estrutura de dados sugerida (adaptar à stack):

```json
{
  "id": "depressao-sertaneja-setentrional",
  "name": "Depressão Sertaneja Setentrional",
  "ground": "stony",
  "density": 0.4,
  "species": [
    {
      "scientific_name": "Cereus jamacaru",
      "common_name": "mandacaru",
      "silhouette": "columnar-cactus",
      "source": null
    }
  ],
  "phenology": [
    { "months": [], "state": "leafless", "label": "", "source": null }
  ],
  "verified": false
}
```

Regra: espécies, meses e rótulos **não podem ser inventados**. Entrada sem `source` fica com `verified: false` e não aparece em produção. O autor preenche e valida.

Rótulo curto junto à ilustração, com tipo e estação. Exemplo de tom: "folha caída", "primeira chuva".

## 6. Data de revisão

O envelhecimento visual dos posts foi descartado em 22/12/2026: dependia do concreto, que saiu, e a jurema já marca a estação. No lugar, texto: com `date-modified` no cabeçalho do post, a abertura mostra "Revised" e a data ao lado da data de publicação. Usar só quando o conteúdo for revisto, não em correção de digitação.

## 7. Gráficos em R

`theme_dmoura()` para ggplot2, mais escalas e exportação.

- Fundo `paper`, texto `ink`, tipografia do site com fallback se a fonte não estiver instalada.
- Grade mínima, eixos com unidade, sem moldura.
- `scale_colour_dmoura_highlight()`: um grupo em `sun`; com dois, o segundo em `leaf`; os demais em cinza.
- Escala categórica separada, verificada para daltonismo. Não derivar da paleta de ilustração.
- Escala sequencial para variável contínua.
- `save_dmoura()`: SVG e PNG, nas larguras da coluna e de página inteira.
- Script de exemplo com `set.seed()`: dispersão, linhas, intervalos de confiança e facetas.
- `fig_dmoura()`: o gráfico dentro do post, em claro e Night, com uma versão desenhada para celular.

O código está em `blog/_R/theme_dmoura.R` e o exemplo em `blog/_R/example_charts.R`.

- **Categórica:** até quatro cores (`data-blue`, `data-ochre`, `data-rose`, `data-violet`), definidas com os outros tokens. A distância mínima entre pares, em OKLab, é 20,8 na visão comum e 11,3 no pior daltonismo simulado; `check_tokens.R` refaz a conta. Com mais grupos, usar facetas ou destaque.
- **Sequencial:** do fundo ao texto, passando por `sun`. Num gráfico com esta escala, o laranja não serve também de destaque.

## 8. Página de artigo

- Uma coluna de 60 a 70 caracteres por linha.
- Notas na margem em tela larga; ao fim da seção em tela estreita.
- A abertura termina em espaço vazio, sem linha; um fio de 2 px abre cada seção.
- O rodapé é o mesmo da home: o autor e a jurema do mês sobre um só chão (seção 9). Sem JavaScript, volta o chão da marca, com o mandacaru no vão.
- Figuras podem ultrapassar a coluna; texto não.
- Cobrir: subtítulos, código, fórmulas em LaTeX, tabelas, citações, figuras com legenda, referências e posts relacionados.

## 9. Correções na home atual

1. **Luz do dia:** as barras partem de um centro comum que não está marcado, e cada par parece um traço único. Abrir um vão no centro.
2. **Rarefação:** explicar as curvas laranja e verde e tirá-las do concreto.
3. **Plantas e chão:** as plantas nascem do vão no chão, como na marca, e não pousam sobre ele. Na luz do dia, a primeira semana é o próprio horizonte, e o mandacaru nasce do vão entre as duas cidades.
4. **Texto e desenho:** cada um tem a sua coluna; um nunca passa por cima do outro, em nenhuma largura.

Feito na etapa 5. O desenho está em `blog/assets/home-art.js` e os números vêm das análises, por `blog/_R/covers.R`. O post escolhe a ilustração com `art` (`daylight`, `branches` ou `curves`) e explica as cores com `art-note`; sem `art`, a home usa a prancha do post.

### Home em tinta (em teste desde 22/12/2026)

- **Abertura:** uma faixa alongada no topo, acima do título, com a serra em pincel seco, sol em aguada, névoa, mandacaru e um vaqueiro pequeno. O contorno é a duração do dia em Sapporo, do equinócio de março ao de setembro. É a mesma cena para qualquer post; o título muda, o desenho não. Um fio de 1 px, mais claro que `rule`, separa a serra do conteúdo; o desenho não leva legenda. Substitui os 52 traços de luz do dia, que ficam para quando esse post descer para a lista.
- **Posts anteriores:** grade de duas colunas iguais, nas mesmas margens do resto da página; uma coluna no celular.
- **Rodapé, em todas as páginas:** uma cena só. Foto, nome e bio ficam sobre o chão, à esquerda; a jurema-preta (*Mimosa tenuiflora*) nasce do mesmo chão, à direita. Em telas menores que 992 px, um fica abaixo do outro.
- **Estação:** a jurema muda com o mês (`CALENDAR`, em `home-art.js`): seca, em flor, na primeira chuva ou com folha cheia. Folhas e flores seguem Azevêdo et al. (2014), tabela 1, em Santa Teresinha (PB), quatro coletas em um lugar. Agosto a novembro (flor) vem do artigo; abril e dezembro, das coletas; janeiro a março e maio a julho são dedução, conferida pelo autor em 22/12/2026. Para ver um mês: `index.html?month=9`.
- **Cor da jurema:** folhas em `leaf` discreto e flores no urucum do sol, desbotado; tronco e chão em tinta. A flor de verdade é branca, e a página da jurema diz isso. As quatro árvores saem de `blog/_art/jurema.js`, com `node _art/render.mjs jurema`.
- **Página da jurema:** a legenda, embaixo do chão, no canto direito, é só um link pequeno (12 px) para `blog/jurema/`, que traz a árvore, a tabela de coletas e os tipos de caatinga, com fontes.
- **Idioma:** a home, o menu e o rodapé existem em português, inglês, espanhol e japonês. Abre em português para quem está no Brasil (pelo fuso horário do aparelho); para os demais, no idioma do navegador, se for um dos quatro, e em inglês nos outros casos. O seletor do menu (botões PT, EN, ES e 日本語; no celular, uma lista) troca e guarda a escolha (`blog/assets/lang.js`). Cada post em português (`index.qmd`) tem as outras versões na mesma pasta (`en.qmd`, `es.qmd`, `ja.qmd`, com as mesmas fotos); `blog/_filters/langs.lua` acha as que existem e cria os links sob o título. No cabeçalho do post em português, `title-xx`, `description-xx` e `image-alt-xx` alimentam a home em cada língua, e `translation` diz aonde o título em inglês leva. O ensaio de Markowetz, em inglês, aponta para o original. Em um post, menu e rodapé seguem o idioma da página.
- **Japonês:** a fonte vem do aparelho do leitor (Hiragino Mincho, Yu Mincho ou Noto Serif JP); a STIX continua nas letras latinas e nos números. Itálico só no que está em alfabeto latino, títulos menores e linhas mais abertas.
- **Imagem principal de cada post:** um desenho em tinta sobre o tema, sem texto, igual em todas as línguas. A cena fica em `blog/_art/<post>.js` (900x675) e `node _art/render.mjs <post>`, dentro de `blog/`, grava na pasta do post `ink.webp`, `ink-dark.webp` e `card.png` (compartilhamento). No cabeçalho: `ink: true`, `image: card.png`, `image-alt` e, no post em português, `image-alt-en`, `image-alt-es` e `image-alt-ja`. Aparece acima do título, na lista da home e na abertura do post; no post mais recente, no alto da home, fica ao lado do título (acima, no celular). Um só acento em urucum por cena; o sol só entra quando cabe no assunto. Em tema de crime, desenhar a evidência, nunca a vítima.
- **Chão:** pincelada fina que seca nas pontas; ondula, menos onde a linha é o zero do gráfico.

Os pincéis estão em `blog/assets/ink.js` e as cenas em `SCENES`, em `blog/assets/home-art.js`. As cores vêm dos tokens do CSS.

## 10. Requisitos gerais

- Texto alternativo com o achado do gráfico, não com a descrição do desenho.
- Respeitar `prefers-reduced-motion`. Nenhuma animação contínua.
- O conteúdo funciona sem JavaScript.
- Não adicionar dependência sem justificar.
- A única textura é a do pincel, nas ilustrações da home.

## 11. Ordem de trabalho

| Etapa | Entrega | Pronto quando |
|---|---|---|
| 1 | Tokens e links (seções 2 e 3) | Contrastes calculados nos dois modos; nenhum hex solto nos componentes |
| 2 | Marca (4) | Três variações na página de comparação; **parar para o autor escolher** |
| 3 | Página de artigo (8) | Post de teste com todos os elementos, em 375 e 1280 px |
| 4 | Tema de gráficos (7) | Script de exemplo roda do zero |
| 5 | Correções da home (9) | Capturas antes e depois |
| 6 | Data de revisão em texto (6) | "Revised" aparece ao lado da data quando há `date-modified` |
| 7 | Caatingas e estações (5) | Sistema pronto; dados não verificados fora de produção |

Uma etapa por vez, cada uma em seu branch.

## 12. Git

- Nunca versionar `.claude/`: manter no `.gitignore`.
- Commits e push com o usuário Git do autor. Sem autoria, coautoria ou assinatura do Claude.
- Push só quando o autor pedir.
