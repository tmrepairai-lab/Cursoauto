# Notas para continuar

Estado a 14/12/2026, 18h45. Lê isto antes de mexer no manual.

## O que é este repositório

- **Raiz (`index.html`, `css/`, `js/`, `img/`)**: o site do *Manual de eletrónica automóvel*, já gerado. Abre `index.html` num browser (de preferência servido: `py -m http.server` na raiz e abrir `http://localhost:8000`). Com o GitHub Pages ativo num repositório público fica em `https://tmrepairai-lab.github.io/Cursoauto/`.
- **`manual/`**: as fontes do manual. É aqui que se edita.
  - `GUIA.md`: regras de escrita (tom, formato Markdown, caixas, imagens do Commons, diagramas SVG, vídeos verificados, segurança). Qualquer lição nova segue este guia.
  - `estrutura.js`: níveis, módulos e lições (128 lições, N0–N6). O nível 6 é a reparação de módulos automóveis (37 lições).
  - `conteudo/<id>.md`: uma lição por ficheiro, com cabeçalho `id/titulo/resumo/leitura`.
  - `diagramas/*.svg`: diagramas desenhados (117), usados com `![legenda](svg:chave)`.
  - `imagens/<bloco>.json`: manifesto das fotografias do Wikimedia Commons (autor, licença, página, miniatura).
  - `img/`: as fotografias já descarregadas (nomes longos; o build encurta-os).
  - `src/manual.js` e `src/manual.css`: o leitor (Markdown, índice, pesquisa, lidas, material, tema).
  - `build.py`: gera o site. `py build.py artifact` → `manual/dist/` com imagens locais; `py build.py single ficheiro.html` → um só HTML com imagens remotas do Commons.
  - `baixar_imagens.py`: descarrega para `img/` as miniaturas listadas nos manifestos (salta as que já existem; o Wikimedia limita pedidos rápidos, por isso tem pausas).
- **`curso/`**: o curso antigo, com exercícios (versão anterior). O `build.py` lê `curso/js/course.js` para a lista de material e as formações por nível.

## Como atualizar o site depois de editar

```powershell
cd manual
py baixar_imagens.py        # só se houver imagens novas nos manifestos
py build.py artifact
```

Depois copiar o conteúdo de `manual/dist/` para a raiz do repositório (substitui `index.html`, `css/`, `js/`, `img/`) e fazer commit.

## O que e## O que falta

Feito: 128 lições escritas (cerca de 322 mil palavras), 117 diagramas, 105 das 118 fotografias do Commons, artifact do claude.ai atualizado («Manual de eletrónica automóvel», slug `3d397d1c-4de8-4e88-b423-2be8d5883bea`) e ficheiro único gerado.

1. **13 fotografias recusadas pelo Wikimedia (erro 429)**: Bad_cap_PS, Alternator1, CrocodileClamponBattery, fusíveis de encaixe, pinça HIOKI, LambdasondeRB, MAF VAG-Pierburg, turbo de geometria variável, Chipbond, wire bonds MD6100, Xenonlamp e mais duas. Correr `py baixar_imagens.py` mais tarde (num dia diferente, de preferência), voltar a gerar e copiar `manual/dist/` para a raiz. Até lá estas imagens são simplesmente omitidas.
2. **Nível 5 sem fotografias**: o redator não chegou a fazer o manifesto `n5.json`. As lições têm diagramas e vídeos. Opcional: acrescentar 1–2 fotografias por lição (sondas de corrente, osciloscópio automóvel, medição de injetores).
3. **6.6–6.9 sem fotografias**: só diagramas. Opcional: pinça SOIC, JTAG, chave com transponder.
4. **Lições sem secção de vídeos** (intencional): 2.3.5, 6.6.4, 6.9.2.
5. **Revisão humana**: os redatores deixaram no texto avisos como «confirma no datasheet», «relatado pela comunidade» ou «a confirmar». Rever sobretudo o N6 e os valores de lei e fiscalidade do 6.9. No N4 ficaram também por confirmar: injetores piezo ou solenoide por variante EA189, códigos de componentes VAG, resistências LSU 4.2/4.9, valores de ralenti.
6. **Visibilidade**: o repositório estava a passar a privado (faltava a confirmação por email no GitHub). Privado no plano gratuito ⇒ o GitHub Pages deixa de funcionar.

tomar com o Claude

Diz: «continua o manual a partir de NOTAS.md no repositório Cursoauto». O trabalho foi feito num clone em `Cursoauto-repo`; numa máquina nova, clona `https://github.com/tmrepairai-lab/Cursoauto` e abre a sessão nessa pasta.

Os commits usam o autor `tmrepairai-lab <tmrepairai-lab@users.noreply.github.com>` (configurado só neste clone) para não expor o email do trabalho.

## Melhorias propostas (revisão de 14/12/2026, ainda por fazer)

Revisão do manual do ponto de vista de um reparador de ECUs e eletrónica automóvel. Nada disto foi implementado.

1. **Mercado português**: o N6 está muito centrado em VAG/Bosch. Acrescentar ao 6.2.5 (e ao 6.4.3 onde se aplicar):
   - Siemens/Continental **SID803/SID807** (PSA 1.6 HDi, Ford TDCi), hoje ausentes;
   - secção própria para **Magneti Marelli** (Fiat/Opel 1.3 Multijet, IAW/MJD);
   - confirmar a profundidade de **Delphi DCM3.x** (Renault 1.5 dCi);
   - reforçar **Denso** (Toyota, Mazda) e **Kostal/Hella** (BCM e conforto).
2. **Tabela de integrados de bancada**: ASIC → função → família de ECU → substituto/doadora (Bosch 30xxx, CJ9xx, ST L9xxx, Infineon TLE). Hoje nenhum destes códigos aparece no texto.
3. **Matriz de ferramentas por família**: método (OBD, bench, boot, BDM) e ferramentas habituais (KTAG/Kess, Autel, Xprog, Orange5, PCMflash, Foxflash). Hoje o texto só diz «consulta a lista de suporte».
4. **Limpar os «confirma»**: há lições com 9–15 avisos (6.3.4, 6.6.4, 6.7.2, 6.9.1). Confirmar cada um ou trocá-lo por uma fonte concreta (datasheet, ElsaWin/erWin). O 6.9.1 (fiscal) tem de ser revisto todos os anos.
5. **Prática**: o manual novo perdeu os exercícios do `curso/`. No fim de cada lição do N6, pôr um caso real (sintoma, medições, «onde está a avaria?») e uma ficha de bancada para imprimir (consumo no arranque, referências de 5 V, CAN, resultado da leitura). Isto implica rever a regra «sem exercícios» do `GUIA.md`.
6. **Fotografias**: o N5 e o 6.6–6.9 só têm diagramas. Fotografias de placas reais com os blocos assinalados (alimentação, etapas de injeção, cristal, ponto de boot); podem ser das minhas placas, que também servem de portefólio.
7. **Temas em falta**: reballing/reflow BGA (só aparece uma vez), unidades de comando das velas de incandescência, recuperação de pistas de etapas queimadas com fotografias do antes e depois.
8. **Site e repositório**:
   - `js/dados.js` tem 2,4 MB e carrega tudo de uma vez: dividir por nível;
   - fontes do Google Fonts não funcionam sem internet na bancada: servir as fontes a partir do repositório;
   - imagens duplicadas (`img/` e `manual/img/`, ~36 MB): gerar a raiz no build e pô-la no `.gitignore`, ou deixar de versionar uma das cópias;
   - visibilidade: o repositório está **público**. Se passar a privado no plano gratuito, o GitHub Pages deixa de funcionar. Decidir.

9. **Pesquisa dentro do HTML**: tudo o que for acrescentado (incluindo as tabelas dos pontos 2 e 3 e os casos do ponto 5) tem de ser encontrável pela pesquisa do site. Verificar se a pesquisa atual (`src/manual.js`) procura no texto completo das lições, nas tabelas e nas legendas, e não só nos títulos; se não procurar, alargá-la. Testar com termos como «SID807», «CJ945», «Marelli» e «boot».
10. **Também no repositório `conhecimento-eletronica`, fora do HTML**: o mesmo conteúdo deve ficar disponível em Markdown simples no repositório `tmrepairai-lab/conhecimento-eletronica` (base de conhecimento de eletrónica), para consultar e pesquisar sem abrir o site. Antes de copiar, ver a estrutura desse repositório e seguir a organização que lá existe. Ideal: um passo no `build.py` (ou um script à parte) que exporta as lições e as tabelas novas para lá, para as duas versões não se desencontrarem.

Ordem sugerida: 1 e 2 primeiro, depois 5. Os pontos 9 e 10 aplicam-se a tudo o que for feito.
