# Notas para continuar

Estado a 15/12/2026 (fim do dia). Lê isto antes de mexer no manual.

## O que é este repositório

- **Raiz (`index.html`, `css/`, `js/`)**: o site do *Manual de eletrónica automóvel*, gerado a partir de `manual/`. As páginas usam diretamente `manual/img/`, `manual/fotos/` e `manual/fontes/` (já não há cópia das imagens na raiz). Abre-o servido: `py -m http.server` na raiz e `http://localhost:8000`. Com o GitHub Pages ativo num repositório público fica em `https://tmrepairai-lab.github.io/Cursoauto/`.
- **`manual/`**: as fontes do manual. É aqui que se edita.
  - `GUIA.md`: regras de escrita. A adenda de 15/12/2026 define os **casos de bancada**, as **fichas de bancada** e as **fotografias próprias**.
  - `estrutura.js`: níveis, módulos e lições (134 lições, N0–N6; o N6 tem 43).
  - `conteudo/<id>.md`: uma lição por ficheiro.
  - `diagramas/*.svg`: 127 diagramas, usados com `![legenda](svg:chave)`.
  - `imagens/<bloco>.json`: manifestos das fotografias do Wikimedia Commons (`imagens/pendentes/` guarda inserções já aplicadas).
  - `img/`: fotografias do Commons descarregadas, com nomes curtos (`nome-hash.ext`).
  - `fotos/`: **as tuas fotografias** de placas (ver `fotos/LEIA-ME.md`); usam-se com `![legenda](foto:ficheiro.jpg)`.
  - `fontes/`: fontes woff2 locais (OFL) e `fontes.css`, para o site funcionar sem internet.
  - `src/manual.js`, `src/manual.css`: o leitor.
  - `build.py`: `py build.py site ..` (gera a raiz do repositório), `py build.py artifact` (→ `manual/dist/`, com cópia das imagens, para o artifact), `py build.py single F.html` (um só ficheiro).
  - `baixar_imagens.py`, `baixar_fontes.py`: descarregam fotografias e fontes.
  - `exportar_conhecimento.py`: exporta o manual em Markdown para o repositório `conhecimento-eletronica` (lições, páginas por ECU e, no fim de cada lição do N6, a ligação para os casos da base).
  - `casos_reais.py`: escolhe casos reais da base de casos do `conhecimento-eletronica` para as lições do N6 e para as páginas por ECU; grava `casos-reais.json` (não editar à mão). O mapa lição → temas e palavras-chave está no topo do script.
  - `ecus.json`: as famílias de ECU que têm página de referência (nome, linhas da matriz do 6.10.2 e a expressão que as encontra no texto e nos casos).
  - `verificar.py`: verificação antes de publicar (ver «Verificação automática»).
- **`curso/`**: o curso antigo, com exercícios. O `build.py` lê `curso/js/course.js` para o material e as formações.

## Como atualizar depois de editar

```powershell
cd manual
py baixar_imagens.py                              # só se houver imagens novas nos manifestos
py casos_reais.py ..\..\conhecimento-eletronica   # só se a base de casos mudou
py build.py site ..                               # site na raiz deste repositório
py verificar.py --site                            # o mesmo que o GitHub corre a cada push
py build.py artifact                              # manual/dist/ para o artifact do claude.ai
py exportar_conhecimento.py ..\..\conhecimento-eletronica   # cópia em Markdown
```

Depois commit aqui e no `conhecimento-eletronica`. O `manual/dist/` está no `.gitignore`.

## Resumo do que foi feito em 15/12/2026 (melhorias 1–10 da revisão de 14/12)

1. **Mercado português**: nova lição **6.2.6** (Siemens/Continental SID803/803A/807, Magneti Marelli IAW/MJD, Delphi DCM3.x, Denso) e reforço do 6.2.5 e do 6.4.3 (Kostal/Hella em BCM e conforto). Nota: SID803/803A no 2.0 HDi; SID807 no 1.6 e-HDi, Ford 1.6 TDCi e Volvo D2.
2. **Tabela de integrados**: nova lição **6.10.1** (ASIC → função → família de ECU → substituto/doadora: Bosch 30xxx, CJ9xx, ST L9xxx, Infineon TLE). 9 linhas ficaram marcadas «não confirmado»; CJ940, CJ950, L9113 e L9122 foram omitidos por falta de fonte.
3. **Matriz de ferramentas**: nova lição **6.10.2** (OBD, bench, boot, BDM por família; KTAG/Kess, Autel, Xprog, Orange5, PCMflash, Foxflash).
4. **«Confirma» limpos**: reescritos ou trocados por fonte concreta, sobretudo em 6.3.4, 6.6.4, 6.7.2 e 6.9.1. No 6.9.1 foram verificados: limite do art. 53.º do CIVA (15 000 € desde 1/7/2025), CAE Rev.4 95310/33130, IAS 2026 (537,13 €), Segurança Social 21,4 % sobre 70 %. No 6.6.4 corrigiram-se citações legais (CP art. 218.º, Deliberação 723/2020 sobre o FAP na inspeção). **Rever o 6.9.1 todos os anos.**
5. **Prática**: as 41 lições práticas do N6 têm um **caso de bancada** (sintoma, medições, «onde está a avaria?», resolução escondida num botão) e 36 têm uma **ficha de bancada** com botão «Imprimir ficha». Os casos são compostos típicos, não clientes reais. O `GUIA.md` passou a permitir esta exceção no N6.
6. **Fotografias**: +16 no N5 e +13 no 6.6–6.9 (Commons). Suporte para fotografias próprias em `manual/fotos/`.
7. **Temas em falta**: novas lições **6.1.5** (BGA: reflow e reballing), **6.2.7** (recuperar pistas e etapas queimadas) e **6.5.6** (unidades de comando das velas de incandescência). A antiga 6.2.6 «Validação» passou a **6.2.8** (todas as referências atualizadas).
8. **Site e repositório**: conteúdo dividido por nível (`js/dados.js` + `js/n0.js`…`n6.js`, carregados quando são precisos); fontes locais; a raiz já não duplica as imagens (usa `manual/img/`); nomes de imagem curtos.
9. **Pesquisa**: procura no texto completo, nas tabelas e nas legendas das imagens (carrega todos os níveis antes de pesquisar). Testado: SID807 (4 lições), CJ945 (1), Marelli (5), boot (22).
10. **conhecimento-eletronica**: o manual exportado em Markdown para a pasta `manual/` desse repositório (uma lição por ficheiro em `nivel-N/`, caixas como alertas do GitHub, diagramas SVG, índice em `manual/LEIA-ME.md`), com `exportar_conhecimento.py` para manter as duas versões iguais.

Também: artifact do claude.ai atualizado (slug `3d397d1c-4de8-4e88-b423-2be8d5883bea`) e ficheiro único regenerado. Total: 134 lições, cerca de 377 mil palavras, 127 diagramas, 151 fotografias.

## Resumo do que foi feito em 15/12/2026, segunda parte (pontos 2, 3, 5 e 6 das melhorias à ferramenta)

- **Casos reais da base nas lições (ponto 2)**: 36 lições do N6 terminam com «Casos reais da base»: quantos casos dessa área há na base do `conhecimento-eletronica`, as causas mais frequentes e os 6 casos mais completos (sintoma, medições, causa, solução, como se confirmou, ligação para o vídeo ao minuto). A escolha é automática (`casos_reais.py`): prefere casos com causa confirmada no vídeo e com medições. Alguns são de carros americanos ou de sistemas vizinhos; o texto avisa. Entram também na pesquisa.
- **Páginas por família de ECU (ponto 3)**: menu **ECUs** (e no topo do índice lateral): 15 famílias (EDC15, EDC16, EDC17, ME7, MED17/MEVD17, MG1/MD1, SID803, SID807, PCR2.1, SIMOS, MJD, IAW, DCM3.x, DCM6.2, Denso). Cada página junta a linha da matriz do 6.10.2, os integrados do 6.10.1, as lições que falam da família (com excerto) e os casos reais. Não trazem informação nova. Escrever o nome da família na pesquisa mostra a página no topo.
- **Pesquisa (ponto 5)**: sinónimos (FAP/DPF/filtro de partículas, centralina/ECU, BSI/BCM/UCH, quadrante/cluster, velas de incandescência/pré-aquecimento, MAF/caudalímetro, e outros: lista `SIN` em `src/manual.js`), com a linha «Também procurei: …»; filtros por marca, fabricante da ECU e nível, com contagens; a caixa de pesquisa guarda o texto.
- **Verificação automática (ponto 6)**: `.github/workflows/verificar.yml` corre `verificar.py --site` a cada push: lições da estrutura com ficheiro, diagramas, imagens e fotografias, caixas conhecidas, cada caso de bancada com resolução, referências «(ver X.Y.Z)» e ligações internas, famílias de ECU com linha na matriz, `casos-reais.json` coerente e o site da raiz gerado com as fontes atuais. O resumo da execução mostra os pontos «não confirmado» (69 em 36 lições; 28 no 6.10.1). No `conhecimento-eletronica`, `.github/workflows/manual-sincronizado.yml` confirma que a pasta `manual/` é igual ao que o Cursoauto exporta (a cada push dessa pasta e às segundas-feiras) e avisa quando a base de casos mudou e é preciso correr `casos_reais.py`.

## O que falta

1. **2 fotografias recusadas pelo Wikimedia**: `Bad_cap_PS.png` e `Placa_Speeduino_v0.3.png`. Correr `py baixar_imagens.py` noutro dia e voltar a gerar; até lá são omitidas.
2. **Fotografias próprias**: pôr fotografias das tuas placas em `manual/fotos/` (alimentação, etapas de injeção, cristal, ponto de boot assinalados). Ainda sem fotografia: 5.3.2, 5.3.3, 6.7.1, 6.8.2, 6.9.1–6.9.4.
3. **Pontos por confirmar**: MJD 6JF (Marelli); o 6.7.1 assume turbo de comando por vácuo com N75 nos motores CBDC/CFHC; as 9 linhas «não confirmado» do 6.10.1; a fotografia da luz do imobilizador é um GIF; a legenda da bancada no 6.9.5 baseia-se só no título do ficheiro.
4. **Imprimir ficha dentro do artifact**: testado no site local; não confirmado se o claude.ai permite `window.print()` dentro do artifact. Se não funcionar, imprimir a partir do site ou do ficheiro único.
5. **Visibilidade**: o repositório está **público**. Se passar a privado no plano gratuito, o GitHub Pages deixa de funcionar. Decisão tua.
6. **Lições sem vídeos** (intencional): 2.3.5, 6.6.4, 6.9.2.
7. **Casos reais**: a escolha por palavras-chave tem ruído (sobretudo 6.4.4, que apanha avarias de faróis e cablagem e não de balastros). Afinar o mapa no topo de `casos_reais.py`. Os casos da tua bancada (`casos-bancada/casos.csv`) ainda não entram: só os dos vídeos.
8. **Páginas por ECU sem casos**: EDC15, SID803, SID807, MJD e DCM3.x não têm casos na base; só têm a matriz, os integrados e as lições.
9. **Fichas preenchíveis** (ponto 1 da lista de melhorias à ferramenta) e **funcionar offline no telemóvel** (ponto 4): por fazer.

## Retomar com o Claude

Diz: «continua o manual a partir de NOTAS.md no repositório Cursoauto». Numa máquina nova, clona `https://github.com/tmrepairai-lab/Cursoauto` e abre a sessão nessa pasta (no Windows, `git config core.longpaths true`).

Os commits usam o autor `tmrepairai-lab <tmrepairai-lab@users.noreply.github.com>` (configurado só neste clone) para não expor o email do trabalho.
