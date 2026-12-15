# Exporta o manual em Markdown simples para o repositório conhecimento-eletronica.
#   py exportar_conhecimento.py CAMINHO_DO_REPOSITORIO
# Escreve CAMINHO/manual/ (apaga e volta a criar só essa pasta):
#   LEIA-ME.md                      índice por nível, com ligações para cada lição
#   <N>-<nível>/<id>-<título>.md    uma lição por ficheiro, legível no GitHub e pesquisável com grep
#   diagramas/*.svg                 os diagramas usados
#   fotos/*                         fotografias próprias (as do Commons ficam como ligação remota)
# As caixas do manual passam a alertas do GitHub e a resolução dos casos a um bloco <details>.
import os, re, sys, json, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import ROOT, conteudo, imagens, read

ESTR = read(os.path.join(ROOT, "estrutura.js"))
ALERTA = {"SEGURANCA": ("CAUTION", "Segurança"), "NOCARRO": ("NOTE", "No automóvel"), "DICA": ("TIP", "Dica de bancada"),
          "ERRO": ("WARNING", "Erro comum"), "NOTA": ("NOTE", "Nota"), "CASO": ("IMPORTANT", "Caso de bancada")}

def slug(s):
    import unicodedata
    s = unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:60]

def niveis():
    out = []
    for m in re.finditer(r'\{n:(\d+), t:"([^"]*)"', ESTR):
        out.append((int(m.group(1)), m.group(2)))
    return out

def modulos():
    return re.findall(r'\{id:"([\d.]+)", t:"([^"]*)"', ESTR)

def converter(md, imgs, prof):
    """prof: prefixo relativo até à pasta manual/ (por exemplo '../')."""
    out, L, i = [], md.replace("\r", "").split("\n"), 0
    while i < len(L):
        ln = L[i]
        m = re.match(r"^!\[([^\]]*)\]\((svg|commons|foto):(.+)\)\s*$", ln.strip())
        if m:
            alt, kind, ref = m.groups()
            if kind == "svg":
                out.append("![%s](%sdiagramas/%s.svg)" % (alt, prof, ref))
            elif kind == "foto":
                out.append("![%s](%sfotos/%s)" % (alt, prof, ref))
            else:
                im = imgs.get(ref)
                if im: out.append("![%s](%s)  \n*Foto: %s · %s · [Wikimedia Commons](%s)*" % (alt, im["src"], im["autor"] or "autor desconhecido", im["licenca"], im["pagina"]))
            i += 1; continue
        if ln.startswith(">"):
            q = []
            while i < len(L) and L[i].startswith(">"):
                q.append(re.sub(r"^>\s?", "", L[i])); i += 1
            t = re.match(r"^\[!(\w+)\]\s*(.*)$", q[0] if q else "")
            tag = t.group(1).upper() if t else None
            if tag == "RESOLUCAO":
                out.append("<details>\n<summary>%s</summary>\n" % (t.group(2).strip() or "Onde estava a avaria"))
                out.extend(q[1:]); out.append("\n</details>"); continue
            if tag in ALERTA:
                kind, lab = ALERTA[tag]
                titulo = t.group(2).strip()
                out.append("> [!%s]" % kind)
                out.append("> **%s%s**" % (lab, (": " + titulo) if titulo else ""))
                for x in q[1:]: out.append("> " + x if x else ">")
                continue
            out.extend("> " + x for x in q); continue
        out.append(ln); i += 1
    return "\n".join(out)

def main():
    if len(sys.argv) < 2:
        print("uso: py exportar_conhecimento.py CAMINHO_DO_REPOSITORIO"); sys.exit(1)
    dest = os.path.join(os.path.abspath(sys.argv[1]), "manual")
    if os.path.isdir(dest): shutil.rmtree(dest)
    os.makedirs(os.path.join(dest, "diagramas"))
    cont, imgs, lv = conteudo(), imagens("remote"), dict(niveis())
    titulos = {l[0]: l[1] for l in re.findall(r'\["([\d.]+)","([^"]*)"', ESTR)}
    usados, fotos, idx = set(), set(), {}
    for lid, c in cont.items():
        n = int(lid.split(".")[0])
        pasta = "nivel-%d" % n
        nome = "%s-%s.md" % (lid, slug(c["titulo"] or titulos.get(lid, ""))[:28].strip("-"))
        usados.update(re.findall(r"\]\(svg:([^)\s]+)\)", c["md"]))
        fotos.update(re.findall(r"\]\(foto:([^)\s]+)\)", c["md"]))
        cab = "# %s %s\n\n" % (lid, c["titulo"] or titulos.get(lid, ""))
        if c["resumo"]: cab += "*%s*\n\n" % c["resumo"]
        cab += "Nível %d · %s%s · [índice do manual](../LEIA-ME.md)\n\n" % (n, lv.get(n, ""), (" · " + c["leitura"] + " de leitura") if c["leitura"] else "")
        os.makedirs(os.path.join(dest, pasta), exist_ok=True)
        open(os.path.join(dest, pasta, nome), "w", encoding="utf-8").write(cab + converter(c["md"], imgs, "../") + "\n")
        idx.setdefault(n, []).append((lid, c["titulo"] or titulos.get(lid, ""), pasta + "/" + nome))
    for k in usados:
        p = os.path.join(ROOT, "diagramas", k + ".svg")
        if os.path.exists(p): shutil.copy(p, os.path.join(dest, "diagramas"))
    if fotos:
        os.makedirs(os.path.join(dest, "fotos"))
        for f in fotos:
            p = os.path.join(ROOT, "fotos", f)
            if os.path.exists(p): shutil.copy(p, os.path.join(dest, "fotos"))
    mods = dict(modulos())
    linhas = ["# Manual de eletrónica automóvel (cópia em Markdown)", "",
              "Cópia de leitura do manual do repositório [tmrepairai-lab/Cursoauto](https://github.com/tmrepairai-lab/Cursoauto), gerada por `manual/exportar_conhecimento.py` desse repositório. **Não edites aqui:** as alterações fazem-se no Cursoauto e exportam-se de novo.", "",
              "Ao contrário do resto desta base, o manual não vem de vídeos: é texto de ensino escrito por um reparador (com o Claude), sem citação por facto. O que não está confirmado vem assinalado no texto. Os valores confirmados na bancada continuam a ser os de `confirmacoes/`.", "",
              "Pesquisa: `grep -ril \"SID807\" manual/` ou a pesquisa do GitHub dentro desta pasta.", ""]
    for n in sorted(idx):
        linhas += ["## Nível %d · %s" % (n, lv.get(n, "")), ""]
        mod_atual = None
        for lid, t, rel in sorted(idx[n], key=lambda x: [int(a) for a in x[0].split(".")]):
            mid = ".".join(lid.split(".")[:2]) if lid.count(".") >= 2 else None
            if mid and mid != mod_atual and mid in mods:
                linhas += ["", "**%s · %s**" % (mid, mods[mid]), ""]; mod_atual = mid
            linhas.append("- [%s %s](%s)" % (lid, t, rel))
        linhas.append("")
    open(os.path.join(dest, "LEIA-ME.md"), "w", encoding="utf-8").write("\n".join(linhas))
    print("exportado para", dest, ":", len(cont), "lições,", len(usados), "diagramas")

if __name__ == "__main__":
    main()
