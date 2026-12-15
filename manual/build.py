# Constrói o manual.
#   py build.py artifact      -> dist/ (index.html, css, js por nível, fonts, img) para o artifact do claude.ai
#   py build.py site DESTINO  -> site na pasta DESTINO (a raiz do repositório), sem copiar imagens:
#                                as páginas usam manual/img, manual/fotos e manual/fontes diretamente
#   py build.py single F      -> um só ficheiro HTML com imagens remotas do Commons e fontes do Google
import os, re, sys, json, glob, shutil, hashlib

ROOT = os.path.dirname(os.path.abspath(__file__))
CURSO = os.path.join(ROOT, "..", "curso", "js", "course.js")
GOOGLE_FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap">'

def read(p):
    with open(p, encoding="utf-8") as f: return f.read()

def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f: f.write(s)

def safe_name(n, thumb=""):
    """Nome antigo (longo) das imagens; só serve para migrar ficheiros já descarregados."""
    base, ext = os.path.splitext(n)
    s = re.sub(r"[^A-Za-z0-9._-]+", "_", base)[:80]
    t = thumb.lower().split("?")[0]
    return s + (".png" if t.endswith(".png") else ".webp" if t.endswith(".webp") else ".jpg")

def local_name(n, thumb=""):
    """Nome curto do ficheiro em manual/img (evita caminhos longos no Windows)."""
    f = safe_name(n, thumb)
    base, ext = os.path.splitext(f)
    return re.sub(r"[^A-Za-z0-9]+", "-", base)[:36].strip("-") + "-" + hashlib.md5(f.encode()).hexdigest()[:6] + ext

def lesson_key(lid):
    return [int(x) for x in re.findall(r"\d+", lid)]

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
    return dict(sorted(out.items(), key=lambda kv: lesson_key(kv[0])))

import unicodedata

def norm1(s):
    """Minúsculas sem acentos, com o mesmo comprimento do texto original (para recortar excertos)."""
    return "".join((unicodedata.normalize("NFD", c)[0] if c else c).lower() for c in s)

def casos_reais():
    p = os.path.join(ROOT, "casos-reais.json")
    return json.loads(read(p)) if os.path.exists(p) else {"licoes": {}, "ecus": {}}

def com_casos(cont, cr):
    """Junta a cada lição do N6 os casos reais escolhidos por casos_reais.py."""
    for lid, v in cr.get("licoes", {}).items():
        if lid in cont: cont[lid]["casos"] = v
    return cont

def texto_simples(md):
    t = re.sub(r"```.*?```", " ", md, flags=re.S)
    t = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r" \1 ", t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"\[!\w+\]", " ", t)
    t = re.sub(r"[#>*`|]", " ", t)
    return re.sub(r"\s+", " ", t)

def linhas_tabela(md):
    """Devolve (cabeçalho, células) de todas as linhas de tabela de um texto Markdown."""
    out, head, prev = [], None, None
    for ln in md.split("\n"):
        ln = ln.strip()
        if not ln.startswith("|"): prev = None; head = None if not ln else head; continue
        cells = [c.strip() for c in ln.strip("|").split("|")]
        if all(re.fullmatch(r":?-{2,}:?", c) for c in cells):
            head = prev; continue
        if head: out.append((head, cells))
        prev = cells
    return out

def paginas_ecu(cont, cr):
    """Uma página por família de ECU: linhas da matriz do 6.10.2, integrados do 6.10.1, lições e casos reais."""
    p = os.path.join(ROOT, "ecus.json")
    if not os.path.exists(p): return []
    fams = json.loads(read(p))["familias"]
    matriz = linhas_tabela(cont.get("6.10.2", {}).get("md", ""))
    ics = linhas_tabela(cont.get("6.10.1", {}).get("md", ""))
    textos = {lid: texto_simples(v["md"]) for lid, v in cont.items()}
    out = []
    for f in fams:
        rx = re.compile(f["re"])
        linhas = [{"cab": h, "cel": c} for h, c in matriz if any(c[0].startswith(l) for l in f["linhas"])]
        ic = [{"cab": h, "cel": c} for h, c in ics if rx.search(norm1(" ".join(c)))]
        lic = []
        for lid, t in textos.items():
            n = norm1(t); ms = list(rx.finditer(n))
            if not ms: continue
            a = max(0, ms[0].start() - 110)
            lic.append({"id": lid, "n": len(ms), "sn": ("…" if a else "") + t[a:a + 260].strip() + "…"})
        lic.sort(key=lambda x: -x["n"])
        out.append({"id": f["id"], "nome": f["nome"], "fab": f["fab"], "tipo": f["tipo"], "linhas": linhas, "ics": ic,
                    "licoes": lic[:15], "nlicoes": len(lic), "casos": cr.get("ecus", {}).get(f["id"]),
                    "re": f["re"]})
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

def migrar_imagens():
    """Renomeia para o nome curto as imagens descarregadas com o nome antigo."""
    for p in glob.glob(os.path.join(ROOT, "imagens", "*.json")):
        try: data = json.loads(read(p))
        except Exception: continue
        for name, v in data.items():
            name = name.replace("File:", "").strip()
            old = os.path.join(ROOT, "img", safe_name(name, v.get("thumb", "")))
            new = os.path.join(ROOT, "img", local_name(name, v.get("thumb", "")))
            if os.path.exists(old) and not os.path.exists(new):
                os.rename(old, new)

def imagens(mode, prefix="img/"):
    """mode 'local': só imagens descarregadas, com src = prefix + nome curto; 'remote': miniatura do Commons."""
    out = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "imagens", "*.json"))):
        try: data = json.loads(read(p))
        except Exception as e:
            print("manifesto inválido:", p, e); continue
        for name, v in data.items():
            name = name.replace("File:", "").strip()
            if mode == "local":
                f = local_name(name, v.get("thumb", ""))
                if not os.path.exists(os.path.join(ROOT, "img", f)): continue
                src = prefix + f
            else:
                src = v.get("thumb") or ""
                if not src: continue
            out[name] = {"src": src, "ficheiro": local_name(name, v.get("thumb", "")),
                         "autor": re.sub(r"<[^>]+>", "", str(v.get("autor", ""))).strip()[:160],
                         "licenca": v.get("licenca", ""), "pagina": v.get("pagina", ""), "w": v.get("largura"), "h": v.get("altura")}
    return out

def fotos(prefix):
    """Fotografias próprias em manual/fotos (usadas com foto:nome.jpg)."""
    out = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "fotos", "*"))):
        if os.path.splitext(p)[1].lower() in (".jpg", ".jpeg", ".png", ".webp"):
            out[os.path.basename(p)] = {"src": prefix + os.path.basename(p)}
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

def js(obj):
    return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")

def clean_imgs(imgs):
    return {k: {a: b for a, b in v.items() if a != "ficheiro"} for k, v in imgs.items()}

def base_data(imgs, fts, ecus):
    mat, form = material()
    return "\n".join(["var IMAGENS=" + js(clean_imgs(imgs)) + ";", "var FOTOS=" + js(fts) + ";", "var ECUS=" + js(ecus) + ";",
                      "var MATERIAL=" + js(mat) + ";", "var FORMACAO=" + js(form) + ";"])

def split_data(cont, diag):
    """LICOES (para o índice) e um script por nível com o texto e os diagramas usados nesse nível."""
    licoes = {k: {"titulo": v["titulo"], "resumo": v["resumo"]} for k, v in cont.items()}
    niveis = {}
    for lid, v in cont.items():
        niveis.setdefault(lid.split(".")[0], {})[lid] = v
    files = {}
    for n, lessons in niveis.items():
        used = set()
        for v in lessons.values():
            used.update(re.findall(r"\]\(svg:([^)\s]+)\)", v["md"]))
        dg = {k: diag[k] for k in sorted(used) if k in diag}
        files["n%s.js" % n] = "MANUAL_NIVEL(%s," % n + js({"conteudo": lessons, "diagramas": dg}) + ");"
    return "var LICOES=" + js(licoes) + ";", files

def fontes_css(prefix):
    p = os.path.join(ROOT, "fontes", "fontes.css")
    if not os.path.exists(p): return None
    return read(p).replace("url(", "url(" + prefix)

HEAD = """<!DOCTYPE html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Manual de eletrónica automóvel</title>
<meta name="claude:search" content="Manual em português de eletrónica e reparação automóvel, para ler por ordem e consultar: segurança, soldadura, instrumentos, reparação de componentes, embebidos e redes CAN, eletricidade automóvel, diagnóstico e, com mais profundidade, reparação de ECUs, ABS, quadrantes, BCM, mecatrónicas e outros módulos, com casos de bancada, fichas para imprimir e tabelas de integrados e ferramentas. Índice lateral, pesquisa, fotografias reais e diagramas, referência rápida e vídeos recomendados no fim de cada lição, material por nível.">
%FONTS%
%CSS%
</head>
<body>
<header class="top">
  <button type="button" class="iconbtn" id="menu-btn" aria-label="Abrir o índice">☰ Índice</button>
  <a class="brand" href="#inicio">Eletrónica automóvel</a>
  <nav class="topnav"><a href="#inicio" data-top="inicio">Início</a><a href="#ecus" data-top="ecus">ECUs</a><a href="#material" data-top="material">Material</a></nav>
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

def build_split(dest, img_prefix, foto_prefix, font_prefix, copy_assets):
    css = read(os.path.join(ROOT, "src", "manual.css"))
    est = read(os.path.join(ROOT, "estrutura.js"))
    app = read(os.path.join(ROOT, "src", "manual.js"))
    cr = casos_reais()
    cont, diag = com_casos(conteudo(), cr), diagramas()
    ecus = paginas_ecu(cont, cr)
    imgs, fts = imagens("local", img_prefix), fotos(foto_prefix)
    licoes, files = split_data(cont, diag)
    for sub in ("css", "js"):
        d = os.path.join(dest, sub)
        if os.path.isdir(d): shutil.rmtree(d)
    write(os.path.join(dest, "css", "manual.css"), css)
    fcss = fontes_css(font_prefix)
    if fcss: write(os.path.join(dest, "css", "fontes.css"), fcss)
    write(os.path.join(dest, "js", "estrutura.js"), est)
    write(os.path.join(dest, "js", "dados.js"), licoes + "\n" + base_data(imgs, fts, ecus))
    for name, s in files.items(): write(os.path.join(dest, "js", name), s)
    write(os.path.join(dest, "js", "manual.js"), app)
    if copy_assets:
        for sub in ("img", "fonts"):
            d = os.path.join(dest, sub)
            if os.path.isdir(d): shutil.rmtree(d)
        for v in imgs.values():
            dst = os.path.join(dest, v["src"]); os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy(os.path.join(ROOT, "img", v["ficheiro"]), dst)
        for k, v in fts.items():
            dst = os.path.join(dest, v["src"]); os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copy(os.path.join(ROOT, "fotos", k), dst)
        if fcss:
            os.makedirs(os.path.join(dest, "fonts"), exist_ok=True)
            for p in glob.glob(os.path.join(ROOT, "fontes", "*.woff2")): shutil.copy(p, os.path.join(dest, "fonts"))
    fonts = '<link rel="stylesheet" href="css/fontes.css">' if fcss else GOOGLE_FONTS
    html = HEAD.replace("%FONTS%", fonts).replace("%CSS%", '<link rel="stylesheet" href="css/manual.css">').replace("%JS%",
        '<script src="js/estrutura.js"></script>\n<script src="js/dados.js"></script>\n<script src="js/manual.js"></script>')
    write(os.path.join(dest, "index.html"), html)
    return cont, imgs, diag, files

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "artifact"
    migrar_imagens()
    if mode == "artifact":
        dist = os.path.join(ROOT, "dist")
        if os.path.isdir(dist): shutil.rmtree(dist)
        cont, imgs, diag, files = build_split(dist, "img/", "img/fotos/", "../fonts/", True)
        print("dist pronto:", len(cont), "lições,", len(imgs), "imagens,", len(diag), "diagramas,", len(files), "ficheiros de nível")
    elif mode == "site":
        dest = os.path.abspath(sys.argv[2])
        cont, imgs, diag, files = build_split(dest, "manual/img/", "manual/fotos/", "../manual/fontes/", False)
        print("site pronto em", dest, ":", len(cont), "lições,", len(imgs), "imagens,", len(diag), "diagramas")
    else:
        outp = sys.argv[2]
        css = read(os.path.join(ROOT, "src", "manual.css"))
        est = read(os.path.join(ROOT, "estrutura.js"))
        app = read(os.path.join(ROOT, "src", "manual.js"))
        cr = casos_reais(); cont = com_casos(conteudo(), cr)
        data = "var CONTEUDO=" + js(cont) + ";\nvar DIAGRAMAS=" + js(diagramas()) + ";\n" + base_data(imagens("remote"), {}, paginas_ecu(cont, cr))
        html = HEAD.replace("%FONTS%", GOOGLE_FONTS).replace("%CSS%", "<style>" + css + "</style>").replace("%JS%",
            "<script>" + est.replace("</", "<\\/") + "</script>\n<script>" + data + "</script>\n<script>" + app.replace("</", "<\\/") + "</script>")
        write(os.path.abspath(outp), html)
        print("ficheiro único:", outp, round(len(html) / 1024), "KB")

if __name__ == "__main__":
    main()
