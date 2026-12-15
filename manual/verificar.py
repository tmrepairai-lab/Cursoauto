# Verifica o manual antes de publicar. Corre no GitHub a cada push (.github/workflows/verificar.yml)
# e pode correr-se à mão:
#   py verificar.py            verifica as fontes
#   py verificar.py --site     também confirma que o site da raiz do repositório está gerado com as fontes atuais
# Sai com código 1 se houver erros. Os avisos não falham a verificação.
import os, re, sys, json, glob, datetime, tempfile, shutil, filecmp

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
erros, avisos = [], []

def read(p):
    with open(p, encoding="utf-8") as f: return f.read().replace("\r", "")

TAGS = {"SEGURANCA", "NOCARRO", "DICA", "ERRO", "NOTA", "CASO", "RESOLUCAO"}
INCERTO = re.compile(r"n[aã]o confirmad|a confirmar|por confirmar|confirma no datasheet|relatado pela comunidade", re.I)

def main():
    est = read(os.path.join(ROOT, "estrutura.js"))
    ids = re.findall(r'\["(\d[\d.]*)","', est)
    idset = set(ids)
    svgs = {os.path.splitext(os.path.basename(p))[0] for p in glob.glob(os.path.join(ROOT, "diagramas", "*.svg"))}
    fotos = {os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "fotos", "*"))}
    man = {}
    for p in glob.glob(os.path.join(ROOT, "imagens", "*.json")):
        try: man.update({k.replace("File:", "").strip(): v for k, v in json.loads(read(p)).items()})
        except Exception as e: erros.append("manifesto inválido %s: %s" % (os.path.basename(p), e))
    from build import local_name
    ecus = json.loads(read(os.path.join(ROOT, "ecus.json")))["familias"]
    ecu_ids = {e["id"] for e in ecus}

    incertos, palavras = {}, 0
    for i in ids:
        p = os.path.join(ROOT, "conteudo", i + ".md")
        if not os.path.exists(p): erros.append("%s: lição na estrutura sem ficheiro em conteudo/" % i); continue
        t = read(p)
        if not t.startswith("---"): erros.append("%s: sem cabeçalho (---)" % i)
        if re.search(r"^# ", re.sub(r"```.*?```", "", t, flags=re.S), re.M): erros.append("%s: tem título de nível 1 (#)" % i)
        palavras += len(t.split())
        for alt, src in re.findall(r"^!\[([^\]]*)\]\((.+)\)\s*$", t, re.M):
            if src.startswith("svg:"):
                if src[4:] not in svgs: erros.append("%s: diagrama em falta %s" % (i, src))
            elif src.startswith("commons:"):
                n = src[8:]
                if n not in man: erros.append("%s: imagem sem manifesto %s" % (i, src))
                elif not os.path.exists(os.path.join(ROOT, "img", local_name(n, man[n].get("thumb", "")))):
                    avisos.append("%s: imagem ainda não descarregada (fica omitida) %s" % (i, n))
            elif src.startswith("foto:"):
                if src[5:] not in fotos: erros.append("%s: fotografia própria em falta em fotos/ %s" % (i, src))
            elif not src.startswith("http"):
                erros.append("%s: origem de imagem desconhecida %s" % (i, src))
        tags = [x.upper() for x in re.findall(r"^>\s*\[!(\w+)\]", t, re.M)]
        for tg in tags:
            if tg not in TAGS: erros.append("%s: caixa desconhecida [!%s]" % (i, tg))
        # cada caso tem a sua resolução logo a seguir
        seq = [x for x in tags if x in ("CASO", "RESOLUCAO")]
        k = 0
        while k < len(seq):
            if seq[k] == "CASO" and (k + 1 >= len(seq) or seq[k + 1] != "RESOLUCAO"):
                erros.append("%s: caso de bancada sem bloco [!RESOLUCAO] a seguir" % i)
            if seq[k] == "RESOLUCAO" and (k == 0 or seq[k - 1] != "CASO"):
                erros.append("%s: [!RESOLUCAO] sem caso antes" % i)
            k += 1
        # referências a outras lições e ligações internas
        for ref in re.findall(r"\(ver (\d+\.\d+(?:\.\d+)?)", t):
            if ref.count(".") == 2 and ref not in idset: erros.append("%s: refere a lição %s, que não existe" % (i, ref))
        for ref in re.findall(r"\]\(#l/([\d.]+)", t):
            if ref not in idset: erros.append("%s: ligação para a lição %s, que não existe" % (i, ref))
        for ref in re.findall(r"\]\(#ecu/([\w-]+)\)", t):
            if ref not in ecu_ids: erros.append("%s: ligação para a ECU %s, que não está em ecus.json" % (i, ref))
        if i.startswith("6.") and i not in ("6.10.1", "6.10.2") and not i.startswith(("6.6.4", "6.8.", "6.9.")) and "[!CASO]" not in t:
            avisos.append("%s: lição do N6 sem caso de bancada" % i)
        n = len(INCERTO.findall(t))
        if n: incertos[i] = n
    extra = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(ROOT, "conteudo", "*.md")) if os.path.basename(p)[:-3] not in idset)
    for x in extra: erros.append("%s: ficheiro em conteudo/ que não está na estrutura" % x)

    # páginas por ECU: cada família tem de encontrar a sua linha na matriz do 6.10.2
    from build import linhas_tabela
    matriz = linhas_tabela(read(os.path.join(ROOT, "conteudo", "6.10.2.md")))
    for e in ecus:
        for l in e["linhas"]:
            if not any(c[0].startswith(l) for _, c in matriz):
                erros.append("ecus.json: a família %s procura a linha «%s», que já não existe na matriz do 6.10.2" % (e["id"], l))
        try: re.compile(e["re"])
        except re.error as x: erros.append("ecus.json: expressão inválida em %s: %s" % (e["id"], x))

    # casos reais
    pc = os.path.join(ROOT, "casos-reais.json")
    if os.path.exists(pc):
        cr = json.loads(read(pc))
        for k in cr.get("licoes", {}):
            if k not in idset: erros.append("casos-reais.json: lição %s não existe" % k)
        for k in cr.get("ecus", {}):
            if k not in ecu_ids: erros.append("casos-reais.json: família %s não está em ecus.json" % k)
        try:
            dias = (datetime.date.today() - datetime.date.fromisoformat(cr.get("gerado", ""))).days
            if dias > 90: avisos.append("casos-reais.json tem %d dias: corre casos_reais.py com a base atual" % dias)
        except ValueError: pass
    else:
        avisos.append("sem casos-reais.json: as lições aparecem sem casos reais")

    if "--site" in sys.argv: verificar_site()

    total_inc = sum(incertos.values())
    resumo = ["## Verificação do manual", "",
              "- Lições: %d (%d palavras)" % (len(ids), palavras),
              "- Erros: %d · avisos: %d" % (len(erros), len(avisos)),
              "- Pontos por confirmar no texto («não confirmado», «a confirmar»…): %d em %d lições" % (total_inc, len(incertos))]
    if incertos:
        resumo.append("  - Mais: " + ", ".join("%s (%d)" % kv for kv in sorted(incertos.items(), key=lambda kv: -kv[1])[:8]))
    print("\n".join(resumo))
    for a in avisos: print("AVISO:", a)
    for e in erros: print("ERRO:", e)
    gs = os.environ.get("GITHUB_STEP_SUMMARY")
    if gs:
        with open(gs, "a", encoding="utf-8") as f:
            f.write("\n".join(resumo) + "\n\n" + "".join("- ⚠ %s\n" % a for a in avisos) + "".join("- ❌ %s\n" % e for e in erros))
        for a in avisos: print("::warning::" + a)
        for e in erros: print("::error::" + e)
    sys.exit(1 if erros else 0)

def verificar_site():
    """Gera o site numa pasta temporária e compara com index.html, css/ e js/ da raiz do repositório."""
    import build, io, contextlib
    raiz = os.path.dirname(ROOT)
    if not os.path.exists(os.path.join(raiz, "index.html")):
        avisos.append("sem site na raiz do repositório"); return
    tmp = tempfile.mkdtemp()
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            build.build_split(tmp, "manual/img/", "manual/fotos/", "../manual/fontes/", False)
        dif = []
        for rel in ["index.html"] + [os.path.relpath(p, tmp) for p in glob.glob(os.path.join(tmp, "css", "*")) + glob.glob(os.path.join(tmp, "js", "*"))]:
            a, b = os.path.join(tmp, rel), os.path.join(raiz, rel)
            if not os.path.exists(b) or read(a) != read(b): dif.append(rel.replace("\\", "/"))
        if dif: erros.append("o site da raiz não corresponde às fontes (%s): corre «py build.py site ..» na pasta manual e faz commit" % ", ".join(dif[:6]))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

if __name__ == "__main__":
    main()
