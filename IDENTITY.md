# Identidade do blog: Daniel Moura

Especificação para evoluir o site existente. Não é um redesign: a home atual é a base.

## 1. Conceito

**Propósito:** um lugar de paz e de lentidão, fora do trabalho e da correria do dia a dia (definido pelo autor em 24/12/2026). Entre duas soluções, vale a que deixa a leitura mais calma. Isso decide também a foto (seção 14) e a escrita (seção 15).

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

O blog abre claro ou escuro conforme o aparelho do leitor e acompanha se ele mudar. O botão do menu continua lá, e a escolha feita nele vale mais que a do aparelho.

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

**Tela inicial do celular:** `blog/_brand/mandacaru-app.svg` é a mesma marca com fundo de papel e o chão sangrando até a borda. A planta e o sol cabem no recorte redondo do Android. `node _art/render.mjs icone`, dentro de `blog/`, grava os PNG em `blog/assets/`: 180 px para o iPhone (`apple-touch-icon.png`) e 192 e 512 px para o Android (`site.webmanifest`, que repete a cor `paper`, porque o formato não lê os tokens).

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
- **Idioma:** a home, o menu e o rodapé existem em português, inglês, espanhol e japonês. Abre em português para quem está no Brasil (pelo fuso horário do aparelho); para os demais, no idioma do navegador, se for um dos quatro; depois no do lugar; e em inglês nos outros casos. Quando o idioma do lugar é outro, ou um post existe na língua do leitor, uma linha abaixo do menu oferece a troca, escrita nessa língua (`blog/_templates/lang-hint.html`); recusada uma vez, não volta. O lugar vem do fuso horário do aparelho: nenhum dado é enviado. O seletor do menu (botões PT, EN, ES e 日本語; no celular, uma lista) troca e guarda a escolha (`blog/assets/lang.js`). Cada post em português (`index.qmd`) tem as outras versões na mesma pasta (`en.qmd`, `es.qmd`, `ja.qmd`, com as mesmas fotos); `blog/_filters/langs.lua` acha as que existem. O menu é o único seletor; os links sob o título só aparecem para quem está sem JavaScript. No cabeçalho do post em português, `title-xx`, `description-xx` e `image-alt-xx` alimentam a home em cada língua, e `translation` diz aonde o título em inglês leva. O ensaio de Markowetz, em inglês, aponta para o original. Em um post, menu e rodapé seguem o idioma da página.
- **Japonês:** a fonte vem do aparelho do leitor (Hiragino Mincho, Yu Mincho ou Noto Serif JP); a STIX continua nas letras latinas e nos números. Itálico só no que está em alfabeto latino, títulos menores e linhas mais abertas.
- **Imagem principal de cada post:** um desenho em tinta sobre o tema, sem texto, igual em todas as línguas. A cena fica em `blog/_art/<post>.js` (900x675) e `node _art/render.mjs <post>`, dentro de `blog/`, grava na pasta do post `ink.webp`, `ink-dark.webp` e `card.png` (compartilhamento). No cabeçalho: `ink: true`, `image: card.png`, `image-alt` e, no post em português, `image-alt-en`, `image-alt-es` e `image-alt-ja`. Aparece acima do título, na lista da home e na abertura do post; no post mais recente, no alto da home, fica ao lado do título (acima, no celular). Um só acento em urucum por cena; o sol só entra quando cabe no assunto. Em tema de crime, desenhar a evidência, nunca a vítima.
- **Página não encontrada:** `blog/404.qmd`, que o GitHub Pages serve em qualquer endereço inexistente. Um vaqueiro segue um rastro de gado que some antes do horizonte: "O rastro acaba aqui". Diz o que houve em uma frase, leva à lista de textos e troca de idioma como a home. O desenho é `blog/_art/404.js`; o acento é o gibão, sem sol.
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
| 8 | Tipografia e leitura confortável (13) | Nenhum tamanho fora da escala; menu cabe em 360 px nas quatro línguas |
| 9 | Idioma e modo do leitor (2 e 9) | Sugestão certa para cada par de lugar e navegador, sem empurrar o texto; claro ou escuro como no aparelho até haver escolha manual |
| 10 | Ícone de celular e página 404 (4 e 9) | Ícone legível em 60 px e no recorte redondo; a 404 funciona em qualquer endereço, nas quatro línguas e sem JavaScript |
| 11 | Fotos e escrita (14 e 15) | Toda foto com autor e licença; nenhum corpo humano em foto; regras aprovadas pelo autor |

Uma etapa por vez, cada uma em seu branch.

## 12. Git

- Nunca versionar `.claude/`: manter no `.gitignore`.
- Commits e push com o usuário Git do autor. Sem autoria, coautoria ou assinatura do Claude.
- Push só quando o autor pedir.

## 13. Tipografia

Os tamanhos e espaços vivem no `:root` de `blog/styles/base.scss`, e **o código prevalece**. `check_tokens.R` acusa tamanho de letra fora da escala.

### Letras

| Letra | Onde |
|---|---|
| STIX Two Text | Todo o texto, títulos, menu e gráficos |
| STIX Two Math | Fórmulas e os sinais `≤ ≥ ≈ ≠ → ←` no meio do texto |
| Atkinson Hyperlegible Mono | Código |
| Atkinson Hyperlegible Next | Só na leitura confortável |

Todas são livres (OFL) e servidas pelo próprio blog. Cada arquivo só é baixado se a página usar um caractere dele. No japonês, a letra vem do aparelho do leitor (seção 9).

### Tamanhos

Oito, e nenhum outro. `em` só para igualar fórmula e código ao texto em volta. No celular estreito, o menu usa versões menores de `--text-note` e `--text-meta`.

| Variável | Uso |
|---|---|
| `--text-fine` | Legenda da jurema e título acadêmico no rodapé |
| `--text-note` | Legenda, nota, sumário, menu no celular |
| `--text-meta` | Data, menu, rodapé, texto de apoio |
| `--text-body` | Texto |
| `--text-lead` | Resumo e frase do blog |
| `--text-sub` | Subtítulo (h3) e nome de lista |
| `--text-head` | Título de seção (h2) e título de post na lista |
| `--text-title` | Título do post |

O tamanho de base é uma porcentagem, equivalente a 19 px: quem aumenta a letra nas configurações do navegador é atendido.

### Regras

- **Peso:** 400 em tudo, inclusive títulos; a hierarquia vem do tamanho. 600 só em **negrito** no texto, palavra-chave de código e nome de lista.
- **Itálico:** nome de espécie, título de obra, palavra estrangeira, subtítulo (h3), citação e cabeçalho de tabela. Não usar para ênfase.
- **Algarismos:** alinhados no texto; alinhados e de largura igual em tabela.
- **Alinhamento:** à esquerda, nunca justificado. Nenhum texto em caixa-alta.

### Leitura confortável (botão Aa)

O leitor pode trocar a letra do texto pela Atkinson Hyperlegible Next, com mais espaço entre letras, palavras e linhas, linhas mais curtas e títulos em pé. A escolha fica guardada no aparelho (`blog/assets/read.js`). Pensada para quem tem dislexia ou baixa visão, mas o botão não promete isso a ninguém.

Por que uma opção, e não a letra do blog, e por que não uma fonte "para dislexia":

- Fontes como OpenDyslexic e Dyslexie não melhoram a leitura de forma confiável: metanálise de 15 estudos, g = -0,04, IC 95% de -0,15 a 0,07 ([Azzarello et al., 2026](https://doi.org/10.1007/s11881-026-00389-8)). As crianças de um dos estudos preferiram Arial e Times ([Kuster et al., 2018](https://doi.org/10.1007/s11881-017-0154-6)).
- O ganho visto com a Dyslexie sumiu quando a Arial recebeu o mesmo espaçamento ([Marinus et al., 2016](https://doi.org/10.1002/dys.1527)).
- Mais espaço entre letras ajudou em um estudo ([Zorzi et al., 2012](https://doi.org/10.1073/pnas.1205566109)), mas atrapalha se o espaço entre palavras não crescer junto ([Galliussi et al., 2020](https://doi.org/10.1007/s11881-020-00194-x)). Por isso os dois crescem.
- Letra sem serifa e em pé foi lida melhor que serifada e itálica por 48 pessoas com dislexia ([Rello e Baeza-Yates, 2013](https://doi.org/10.1145/2513383.2513447)); letra maior também ajudou ([Rello e Baeza-Yates, 2015](https://doi.org/10.1007/s10209-015-0438-8)).
- Linhas curtas ajudaram estudantes com dislexia ([Schneps et al., 2013](https://doi.org/10.1371/journal.pone.0071161)).

Limites: esses achados vêm dos resumos dos artigos. A Atkinson foi feita para baixa visão, e não encontramos estudo dela com leitores com dislexia. Os valores de espaço são escolha de projeto, não valores testados. **Falta testar com leitores.**

## 14. Fotos

Proposta de 25/12/2026, à espera da aprovação do autor.

**Quando entra.** A foto é a evidência de que o texto fala, e o leitor precisa vê-la. Para abrir, ilustrar ou dar clima, desenho em tinta. Esquema e diagrama são refeitos com as cores do blog. Captura de tela com texto vira texto.

**O que não entra**

- Corpo de pessoa, mesmo fechado em aviso. O texto conta o que a perícia viu.
- Rosto de suspeito, acusado ou vítima.
- Foto sem autor ou sem licença conhecida.

Animal morto e ferida só entram fechados em aviso (`details.sensitive`), com uma frase que diz o que a foto mostra.

**Crédito.** Na legenda, em linha própria e nas quatro línguas:

```
![O que a foto mostra. [Foto: [autor, fonte](endereço), licença]{.credit}](foto-1.jpg){fig-alt="Descrição para quem não vê."}
```

Ordem de preferência: foto do autor; domínio público; CC BY ou CC BY-SA; figura de artigo em CC BY; foto cujo dono permite uso não comercial com crédito. Dar o crédito é obrigatório, mas não substitui a licença: a [Lei 9.610/1998](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm) pede autorização para reproduzir (art. 29), admite a citação para estudo com autor e origem (art. 46, III) e exige o nome do fotógrafo (art. 79, § 1º). Em caso de dúvida, trocar a foto. Isto é leitura da lei, não parecer jurídico.

**Forma.** Na largura do texto, sem moldura, sombra ou canto redondo. Sem filtro, recorte ou cor trocada, nem no modo escuro: a cor pode ser o dado, e a lei veda alterar a foto alheia (art. 79, § 2º). Mínimo de 700 px de largura; o ideal são 1.280. Foto menor que isso não é esticada, é trocada.

## 15. Escrita

Proposta de 25/12/2026, à espera da aprovação do autor. Vale para textos novos; post antigo só muda se o autor pedir.

**Tom.** Uma conversa em voz baixa com alguém curioso que não é da área. Em primeira pessoa quando houver opinião ou lembrança, e com "você" para o leitor.

| Parte | Como |
|---|---|
| Título | Diz o assunto. Maiúscula só na primeira palavra e em nome próprio. Sem suspense e sem choque |
| Resumo | Uma frase com o achado, não com a promessa |
| Abertura | Uma cena, uma pergunta ou um fato. Não anuncia o que o texto vai fazer |
| Frase | Uma ideia. Passou de 30 palavras, vira duas |
| Parágrafo | Um passo do raciocínio. Passou de 100 palavras, dividir |
| Fim | Volta à cena ou à pergunta, ou diz o que ainda não se sabe. Sem a seção "Conclusão" e sem pedir nada ao leitor |

**Palavras que gritam ou apressam:** cortar "extremamente", "absurda", "incrivelmente", "terrível", "!" e "?!". O fato, dito com calma, pesa mais.

**Dúvida.** Dizer de quem é a afirmação e quanto ela vale: "um estudo com quatro porcos sugere", e não "foi provado".

**Violência.** Contar a investigação, não o sofrimento. Um detalhe só fica se explica a evidência. Vítima sem nome, salvo se ela mesma contou o caso em público. Quando o assunto for pesado, uma frase antes diz o que vem e deixa o leitor escolher.

**Convenções**

- Espécie: nome inteiro na primeira vez, depois abreviado, em itálico. "spp." e "sp." ficam fora do itálico: *Meloidogyne* spp.
- Sigla: por extenso na primeira vez, com a sigla portuguesa: intervalo pós-morte (IPM).
- Termo estrangeiro: traduzir; o original vai entre parênteses se ajudar a buscar.
- "O mesmo" não substitui pronome: "a resposta seria", e não "a resposta da mesma seria".

**Outras línguas.** Traduzir o sentido e o ritmo, não a frase. O espanhol trata o leitor por *tú*; o japonês usa です・ます.
