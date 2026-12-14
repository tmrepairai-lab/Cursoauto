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
