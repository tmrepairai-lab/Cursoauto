# Constrói o manual.
#   py build.py artifact   -> dist/ (index.html, css, js, img) com imagens locais
#   py build.py single F   -> um só ficheiro HTML com imagens remotas do Commons
import os, re, sys, json, glob, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
CURSO = os.path.join(ROOT, "..", "curso", "js", "course.js")

def read(p):
    with open(p, encoding="utf-8") as f: return f.read()

def safe_name(n, thumb=""):
    base, ext = os.path.splitext(n)
    s = re.sub(r"[^A-Za-z0-9._-]+", "_", base)[:80]
    t = thumb.lower().split("?")[0]
    return s + (".png" if t.endswith(".png") else ".webp" if t.endswith(".webp") else ".jpg")

def conteudo():
    out = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "conteudo", "*.md"))):
        t = read(p).replace("\r", "").lstrip("﻿")
        meta, body = {}, t
        m = re.match(r"^---\n(.*?)\n---\n?(.*)$", t, re.S)
        if m:
            for ln in m.group(1).split("\n"):
                if ":" in ln:
                    k, v = ln.split(":", 1); meta[k.strip()] = v.strip()
            body = m.group(2)
        lid = meta.get("id") or os.path.splitext(os.path.basename(p))[0]
        out[lid] = {"titulo": meta.get("titulo", ""), "resumo": meta.get("resumo", ""), "leitura": meta.get("leitura", ""), "md": body.strip()}
    return out

def diagramas():
    out = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "diagramas", "*.svg"))):
        s = read(p)
        s = re.sub(r"<\?xml.*?\?>", "", s, flags=re.S)
        s = re.sub(r"<!DOCTYPE.*?>", "", s, flags=re.S)
        s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
        s = re.sub(r"<script.*?</script>", "", s, flags=re.S | re.I)
        s = re.sub(r"<style.*?</style>", "", s, flags=re.S | re.I)
        s = re.sub(r"\son\w+\s*=\s*(\"[^\"]*\"|'[^']*')", "", s, flags=re.I)
        s = re.sub(r"(xlink:)?href\s*=\s*\"(?!#)[^\"]*\"", "", s)
        s = re.sub(r"<image\b[^>]*>", "", s, flags=re.I)
        m = re.search(r"<svg\b[^>]*>", s)
        if not m: continue
        tag = re.sub(r'\s(width|height)="[^"]*"', "", m.group(0))
        s = s[:m.start()] + tag + s[m.end():]
        out[os.path.splitext(os.path.basename(p))[0]] = s.strip()
    return out

def imagens(mode):
    out = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "imagens", "*.json"))):
        try: data = json.loads(read(p))
        except Exception as e:
            print("manifesto inválido:", p, e); continue
        for name, v in data.items():
            name = name.replace("File:", "").strip()
            if mode == "artifact":
                f = safe_name(name, v.get("thumb", ""))
                if not os.path.exists(os.path.join(ROOT, "img", f)): continue
                import hashlib
                short = re.sub(r"[^A-Za-z0-9]+", "-", os.path.splitext(f)[0])[:36].strip("-") + "-" + hashlib.md5(f.encode()).hexdigest()[:6] + os.path.splitext(f)[1]
                src = "img/" + short
                v = dict(v); v["_orig"] = os.path.join(ROOT, "img", f)
            else:
                src = v.get("thumb") or ""
                if not src: continue
            out[name] = {"src": src, "autor": re.sub(r"<[^>]+>", "", str(v.get("autor", ""))).strip()[:160],
                         "licenca": v.get("licenca", ""), "pagina": v.get("pagina", ""), "w": v.get("largura"), "h": v.get("altura"), "_orig": v.get("_orig")}
    return out

def material():
    src = read(CURSO)
    blocks = re.findall(r"material:\[(.*?)\n  \]", src, re.S)
    lv6 = {"Lição 6.2.2": "Módulo 6.3", "Módulo 6.3. De centenas": "Módulo 6.6. De centenas", "Lição 6.4.2": "Lição 6.7.2", "Módulo 6.4. Preço": "Módulo 6.7. Preço"}
    out = []
    for i, b in enumerate(blocks):
        items = []
        for it in re.findall(r"\{k:.*?\}(?=,?\n)", b + "\n"):
            js = re.sub(r'([{,])(k|t|q|a|b|opt):', r'\1"\2":', it)
            try: o = json.loads(js)
            except Exception as e:
                print("item de material ignorado:", it[:60], e); continue
            if i == 6:
                for a, z in lv6.items(): o["q"] = o["q"].replace(a, z)
            if o.get("k") == "curso4": continue
            items.append(o)
        out.append(items)
    form = {}
    for m in re.finditer(r'\{n:(\d),.*?(?=\n \{n:|\n\];)', src, re.S):
        e = re.search(r'externa:"((?:[^"\\]|\\.)*)"', m.group(0))
        if e: form[m.group(1)] = e.group(1)
    return out, form

def js_data(mode):
    mat, form = material()
    parts = [
        "var CONTEUDO=" + json.dumps(conteudo(), ensure_ascii=False) + ";",
        "var DIAGRAMAS=" + json.dumps(diagramas(), ensure_ascii=False) + ";",
        "var IMAGENS=" + json.dumps({k: {a: b for a, b in v.items() if a != "_orig"} for k, v in imagens(mode).items()}, ensure_ascii=False) + ";",
        "var MATERIAL=" + json.dumps(mat, ensure_ascii=False) + ";",
        "var FORMACAO=" + json.dumps(form, ensure_ascii=False) + ";",
    ]
    return "\n".join(parts).replace("</", "<\\/")

HEAD = """<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Manual de eletrónica automóvel</title>
<meta name="claude:search" content="Manual em português de eletrónica e reparação automóvel, para ler por ordem e consultar: segurança, soldadura, instrumentos, reparação de componentes, embebidos e redes CAN, eletricidade automóvel, diagnóstico e, com mais profundidade, reparação de ECUs, ABS, quadrantes, BCM, mecatrónicas e outros módulos. Índice lateral, pesquisa, fotografias reais e diagramas, referência rápida e vídeos recomendados no fim de cada lição, material por nível.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap">
%CSS%
</head>
<body>
<header class="top">
  <button type="button" class="iconbtn" id="menu-btn" aria-label="Abrir o índice">☰ Índice</button>
  <a class="brand" href="#inicio">Eletrónica automóvel</a>
  <nav class="topnav"><a href="#inicio" data-top="inicio">Início</a><a href="#material" data-top="material">Material</a></nav>
  <span class="grow"></span>
  <span id="status" role="status"></span>
  <button type="button" class="iconbtn" id="theme-btn" aria-label="Mudar entre tema claro e escuro">◐</button>
</header>
<div class="shell">
  <aside class="side" id="side" aria-label="Índice do manual">
    <form class="search" id="search-form" role="search"><input id="q" type="search" placeholder="Pesquisar no manual" aria-label="Pesquisar no manual"><button type="submit" class="iconbtn">Ir</button></form>
    <nav id="toc"></nav>
  </aside>
  <main class="main" id="main"></main>
</div>
<div id="zoom" role="dialog" aria-label="Imagem ampliada"><img alt=""></div>
%JS%
</body>
</html>
"""

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "artifact"
    css = read(os.path.join(ROOT, "src", "manual.css"))
    est = read(os.path.join(ROOT, "estrutura.js"))
    app = read(os.path.join(ROOT, "src", "manual.js"))
    if mode == "artifact":
        dist = os.path.join(ROOT, "dist")
        if os.path.isdir(dist): shutil.rmtree(dist)
        os.makedirs(os.path.join(dist, "css")); os.makedirs(os.path.join(dist, "js"))
        open(os.path.join(dist, "css", "manual.css"), "w", encoding="utf-8").write(css)
        open(os.path.join(dist, "js", "estrutura.js"), "w", encoding="utf-8").write(est)
        open(os.path.join(dist, "js", "dados.js"), "w", encoding="utf-8").write(js_data("artifact"))
        open(os.path.join(dist, "js", "manual.js"), "w", encoding="utf-8").write(app)
        imgs = imagens("artifact")
        if imgs:
            os.makedirs(os.path.join(dist, "img"))
            for v in imgs.values():
                shutil.copy(v["_orig"], os.path.join(dist, v["src"]))
        html = HEAD.replace("%CSS%", '<link rel="stylesheet" href="css/manual.css">').replace("%JS%",
            '<script src="js/estrutura.js"></script>\n<script src="js/dados.js"></script>\n<script src="js/manual.js"></script>')
        open(os.path.join(dist, "index.html"), "w", encoding="utf-8").write(html)
        print("dist pronto:", len(conteudo()), "lições,", len(imgs), "imagens,", len(diagramas()), "diagramas")
    else:
        outp = sys.argv[2]
        html = HEAD.replace("%CSS%", "<style>" + css + "</style>").replace("%JS%",
            "<script>" + est.replace("</", "<\\/") + "</script>\n<script>" + js_data("single") + "</script>\n<script>" + app.replace("</", "<\\/") + "</script>")
        open(outp, "w", encoding="utf-8").write(html)
        print("ficheiro único:", outp, round(len(html) / 1024), "KB")

if __name__ == "__main__":
    main()
