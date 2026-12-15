# Guia de escrita do manual

O curso passou a ser um **manual de ensino e consulta**: sem exercícios soltos, sem perguntas de verificação, sem passos para marcar. As exceções são os casos de bancada e as fichas de bancada do nível 6 e a secção «Prática na bancada» dos níveis 1 e 2 (ver as adendas no fim). Lê-se como um bom livro técnico escrito por um reparador experiente, e volta-se a ele como referência.

## Leitor

- Engenheiro eletrotécnico licenciado que trabalha em software (Python, Windows). Português de Portugal (pt-PT, acordo ortográfico de 1990, «registo», «ecrã», «ficheiro», «telemóvel», «centralina» também aceite ao lado de «ECU»).
- Sabe a teoria de circuitos da faculdade: **não expliques lei de Ohm, o que é um díodo, um transístor ou um condensador**. Explica o que a faculdade não ensina: como as coisas falham, como se mede na prática, o que se vê na bancada, o que distingue um reparador experiente.
- Usa analogias de software quando ajudam (depuração, logs, testes de regressão, controlo de versões).
- Carro de referência: VW Golf VI 2.0 TDI 110 cv (plataforma PQ35, motor CFHC/CBDC, ECU Bosch EDC17). Marcas de interesse: VAG, PSA, BMW, Renault. Vive em Viseu.
- Objetivo profissional: reparação de ECUs e módulos automóveis, depois gestão de motor; híbridos e elétricos só no fim e só com formação certificada.

## Tom e conteúdo

- Escreve como um técnico sénior a explicar a um colega júnior inteligente: direto, concreto, com números reais (tensões, correntes, temperaturas, tempos, referências de componentes), com «porquê» e com o que se vê de facto.
- **Muito conteúdo.** Alvos por lição: níveis 0–3: 1500–2500 palavras; níveis 4–5: 2500–3500; nível 6 (reparação de módulos): 3000–4500. Nada de enchimento: densidade técnica.
- Sem exercícios (exceto os casos e fichas do nível 6, ver adenda), tarefas, «agora faz isto», perguntas ao leitor ou listas de verificação de aprendizagem. Procedimentos de diagnóstico e reparação **são conteúdo** e devem aparecer, descritos como «o procedimento é…», «na bancada faz-se assim…».
- Não inventes. Quando não tens a certeza de um valor, de uma referência de componente, de uma avaria «conhecida» ou de um recurso, diz-o («confirma no datasheet», «ordem de grandeza», «relatado com frequência em fóruns de reparação, não confirmado pelo fabricante»). Nunca inventes números de peça, nomes de pinos ou valores de documentação de fabricante.
- Não copies texto de fontes. Escreve com as tuas palavras.

## Segurança (obrigatório)

- Avisa sempre dos riscos: 230 V, condensadores carregados (fontes, balastros de xénon, inversores), baterias de lítio, airbags e pré-tensores, alta tensão em híbridos e elétricos, combustível e alta pressão de common-rail, ventoinhas que arrancam com a ignição desligada, alta tensão de ignição.
- **Nunca** incentives trabalho em alta tensão automóvel (híbridos/elétricos) sem formação certificada. Airbags: só teoria; não se reparam módulos nem se manipulam dados de colisão.
- Manipulação de conta-quilómetros, remoção ou desativação de FAP, EGR, AdBlue/SCR, e contornar imobilizadores de carros que não são do cliente: ilegal, fora do manual. Explica o enquadramento quando o tema aparece.

## Formato dos ficheiros

Uma lição = um ficheiro Markdown em `manual/conteudo/<id>.md` (por exemplo `manual/conteudo/6.2.1.md`), em UTF-8.

```
---
id: 6.2.1
titulo: Alimentação e reguladores da ECU
resumo: Uma frase que diz o que a lição ensina.
leitura: 25 min
---

## Primeira secção
Texto…
```

Markdown aceite (o leitor da página só percebe isto):

- `##` secções e `###` subsecções (nunca `#`). As secções aparecem no índice lateral da lição.
- Parágrafos, `**negrito**`, `*itálico*`, `` `código` ``, ligações `[texto](https://…)`.
- Listas `- ` e `1. ` (um nível; sublistas com dois espaços também funcionam).
- Tabelas com `|` e linha de separação `|---|---|`. Usa tabelas para valores de referência: são o que torna o manual útil para consulta.
- Blocos de código com três crases (para Python, tramas CAN, dumps hexadecimais).
- Caixas, com uma das etiquetas abaixo na primeira linha e o texto nas linhas seguintes, todas começadas por `> `:
  - `> [!SEGURANCA]` riscos e regras de segurança
  - `> [!NOCARRO]` como isto aparece num automóvel / no Golf
  - `> [!DICA]` truque de bancada de quem tem experiência
  - `> [!ERRO]` erro comum ou armadilha
  - `> [!NOTA]` ressalva, incerteza ou contexto
- Imagens (ver abaixo): `![Legenda curta e informativa](commons:Nome_do_ficheiro.jpg)` ou `![Legenda](svg:chave)`, sozinhas numa linha.

Estrutura recomendada para cada lição (adapta ao tema):
1. Abertura curta: porque isto importa na reparação.
2. Como funciona / o que está por dentro (com imagem real ou diagrama).
3. Como se mede / diagnostica na prática (procedimentos, valores esperados, formas de onda descritas).
4. Como falha e como se repara (avarias típicas, causas, sinais, reparação, componentes de substituição).
5. Segurança relevante.
6. `## Referência rápida` — tabela ou lista compacta para consulta (valores, sequências, regras).
7. `## Vídeos para ver a seguir` — obrigatório quando existir algo bom (ver abaixo).

## Imagens reais (Wikimedia Commons)

- 1 a 4 imagens por lição quando houver fotografias reais úteis (componentes, ferramentas, placas, sensores, módulos, formas de onda, ligações). Preferência por fotografias reais.
- Só ficheiros do Wikimedia Commons com licença livre (CC0, domínio público, CC BY, CC BY-SA). **Confirma cada ficheiro** com a API, por exemplo:
  `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=800&titles=File:NOME.jpg`
  e regista-o no manifesto do teu bloco `manual/imagens/<bloco>.json` (ver o formato abaixo). Se a API não devolver o ficheiro, não o uses.
- Pesquisa de ficheiros: `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=20&srsearch=TERMOS`
- **Não descarregues imagens.** Só regista o endereço da miniatura de 800 px (`thumburl`), o autor, a licença e a página.
- Formato do manifesto (um objeto JSON, chave = nome do ficheiro exatamente como usado no Markdown, sem «File:»):

```json
{
  "Bosch_EDC17_ECU.jpg": {
    "thumb": "https://upload.wikimedia.org/wikipedia/commons/thumb/…/800px-….jpg",
    "autor": "Nome do autor (texto simples, sem HTML)",
    "licenca": "CC BY-SA 4.0",
    "pagina": "https://commons.wikimedia.org/wiki/File:…",
    "largura": 800,
    "altura": 600
  }
}
```

## Diagramas desenhados (SVG)

Quando uma fotografia não explica (esquemas de blocos, formas de onda, circuitos de proteção, árvores de alimentação, ligações de medição), desenha um diagrama SVG em `manual/diagramas/<chave>.svg` e usa `![Legenda](svg:<chave>)`. Chave em minúsculas com hífenes, prefixada pelo id da lição (ex.: `6-2-1-arvore-alimentacao`).

Regras do SVG (é inserido diretamente na página, que tem tema claro e escuro):
- Só `<svg viewBox="0 0 L A" xmlns="http://www.w3.org/2000/svg">`, sem `width`/`height`, sem `<style>`, sem scripts, sem imagens externas. Largura de 600 a 800 unidades.
- Linhas e texto com `stroke="currentColor"` / `fill="currentColor"`; destaque com `stroke="var(--acc)"` ou `fill="var(--acc)"`; caixas com `fill="none"` ou `fill="var(--panel)"`. Texto com `font-size="13"` a `15`, `font-family="inherit"`.
- Simples, legível, sem texto sobreposto às linhas. Menos é mais.

## Vídeos

- Secção final `## Vídeos para ver a seguir` com 1 a 4 vídeos quando forem realmente bons (EEVblog, Learn Electronics Repair, ScannerDanner, Pico Technology, Mr SolderFix, Louis Rossmann para técnica de microssoldadura, canais de reparação de ECUs e ABS, fabricantes de ferramentas…). Não ponhas vídeos fracos só para encher.
- **Confirma cada vídeo** com o oEmbed do YouTube: `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID` — tem de devolver título e canal. Usa o título exato devolvido.
- Formato de cada linha: `- [Título exato](https://www.youtube.com/watch?v=ID) — Canal. Uma frase sobre o que tirar do vídeo.`

## Leituras

Podes terminar com `## Para aprofundar` (livros, notas de aplicação, documentação), com ligações verificadas quando as deres. Nada de ligações não verificadas.


## Adenda de 15/12/2026: casos, fichas, fotografias próprias, referências cruzadas

### Caso de bancada (nível 6, obrigatório nas lições práticas)

No fim das lições do nível 6, antes de `## Referência rápida`, uma secção `## Caso de bancada` com **um** caso completo. É um caso típico, composto a partir de avarias conhecidas desse tipo de módulo: não o apresentes como um caso documentado de um cliente real, e não inventes estatísticas. Os valores medidos têm de ser plausíveis e coerentes com o resto da lição.

Formato exato (o leitor transforma isto numa caixa de caso e numa resolução que só abre com um clique):

```
## Caso de bancada

> [!CASO] Golf VI 2.0 TDI: não pega, sem comunicação com a ECU
> **Módulo:** Bosch EDC17C46, 03L 906 018 …
> **Sintoma:** …
> **Medições:**
> - consumo em repouso com 12 V: …
> - 5 V de referência: …
> **Onde está a avaria?**

> [!RESOLUCAO] Onde estava a avaria
> Raciocínio passo a passo: o que cada medição eliminou, o componente avariado, a reparação, a validação e o que ficou registado na ficha.
```

A primeira linha da caixa `[!CASO]` leva o título do caso a seguir à etiqueta. A resolução é escrita para ensinar o raciocínio, não só a resposta.

### Ficha de bancada (nível 6, nas lições onde houver um procedimento de medição)

Logo a seguir ao caso, uma secção `## Ficha de bancada`: uma ou duas tabelas para imprimir e preencher à mão na bancada. Colunas típicas: `| Ponto / medição | Como medir | Valor esperado | Medido |`, com a última coluna vazia (deixa a célula com um espaço). No fim, uma linha de identificação: módulo, referência, data, resultado. Sem texto corrido; a página tem um botão que imprime só a ficha.

### Fotografias próprias

Fotografias tiradas pelo autor do manual (placas reparadas, antes e depois) entram como `![Legenda](foto:nome-do-ficheiro.jpg)`, com o ficheiro em `manual/fotos/`. Não uses `foto:` sem o ficheiro existir.

### Referências cruzadas

As lições de referência do módulo 6.10 (integrados de bancada, ferramentas por família) são consultadas a partir das outras: quando uma lição fala de um integrado ou de uma ferramenta, aponta para elas («ver 6.10.1»).

## Adenda de 15/12/2026 (2): prática na bancada nos níveis 1 e 2

Um técnico que avaliou o manual apontou a falta de prática guiada. Cada lição dos níveis 1 e 2 tem por isso, imediatamente antes de `## Referência rápida`, uma secção `## Prática na bancada`, sempre com este formato:

```
## Prática na bancada

**Tempo:** cerca de 30 min. **Material:** só o que a lista de material do nível já pede.

1. Passo curto: o que montar ou medir.
2. **Prevê:** o valor que o leitor escreve antes de medir. Mede.

**Feito quando:** critério observável ou valor esperado.
```

Regras:

- Cerca de 30 minutos, com o material do nível (`MATERIAL` em `curso/js/course.js`) e dos níveis anteriores; nada novo.
- Passos numerados, uma linha cada. Em cada prática o leitor **prevê antes de medir**.
- O valor esperado vem do texto da própria lição ou calcula-se a partir dele. Se a lição não dá um número e ele não é calculável, o critério é observável («o componente sai sem ser puxado»), não um número inventado.
- Uma só linha «Feito quando».
- Segurança: nada a 230 V antes da lição 2.5.1 (só aparelhos com transformador externo de baixa tensão). No módulo 2.5 a prática segue o que a lição manda: transformador de isolamento, lâmpada em série, uma mão, medir e descarregar o condensador de entrada, massa do osciloscópio nunca no primário. As práticas 2.5.1 a 2.5.3 fazem-se com a ficha fora da tomada.
