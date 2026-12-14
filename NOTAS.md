# Notas para continuar

Estado a 14/12/2026, ao fim da tarde. Lê isto antes de mexer no manual.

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

## O que estava a meio

1. **Nível 5 (16 lições)**: as lições estão escritas, mas o redator ainda estava a fechar a lista de imagens; `manual/imagens/n5.json` pode não existir. As lições do N5 aparecem sem fotografias até haver manifesto. Verificar se alguma lição do N5 referencia `commons:` sem manifesto.
2. **Nível 4**: o manifesto `n4.json` chegou depois do primeiro download; faltam descarregar as fotografias do N4 e algumas do N2. Correr `py baixar_imagens.py` e voltar a gerar.
3. **Fotografias que o Wikimedia recusou (429)**: correr de novo `baixar_imagens.py` mais tarde. Imagens sem ficheiro são simplesmente omitidas pelo build.
4. **6.6–6.9 sem fotografias**: o Commons esteve bloqueado para esse redator; só tem diagramas. Opcional: acrescentar 1–2 imagens por lição (JTAG, pinça SOIC, chave com transponder, Speeduino).
5. **Lições sem secção de vídeos** (intencional): 2.3.5, 6.6.4, 6.9.2.
6. **Revisão humana pendente**: cada redator marcou no texto o que não conseguiu confirmar («confirma no datasheet», «relatado pela comunidade», «a confirmar»). Vale a pena uma leitura crítica, sobretudo no N6 e nos números de lei/fiscalidade do 6.9.
7. **Publicar**:
   - artifact do claude.ai «Curso de eletrónica automóvel» (slug `3d397d1c-4de8-4e88-b423-2be8d5883bea`): republicar com os ficheiros de `manual/dist/` (modo replace) e capacidades `db` + `assets` + `downloads`. O manual guarda as lidas em `lidas/<id-com-hífenes>`, o material em `material/n<nível>` e a última lição em `state/leitura`.
   - ficheiro único para enviar: `py build.py single Manual-eletronica-automovel.html` (usa imagens remotas; precisa de internet para as fotos).
8. **Visibilidade**: este repositório estava a passar a privado (faltava a confirmação por email no GitHub). Privado no plano gratuito ⇒ o GitHub Pages deixa de funcionar.

## Para retomar com o Claude

Diz: «continua o manual a partir de NOTAS.md no repositório Cursoauto». O trabalho foi feito num clone em `Cursoauto-repo`; numa máquina nova, clona `https://github.com/tmrepairai-lab/Cursoauto` e abre a sessão nessa pasta.

Os commits usam o autor `tmrepairai-lab <tmrepairai-lab@users.noreply.github.com>` (configurado só neste clone) para não expor o email do trabalho.
