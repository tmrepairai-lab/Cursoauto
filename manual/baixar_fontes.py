# Descarrega as fontes do manual (Google Fonts, licença SIL Open Font License) para fontes/,
# só os subconjuntos latin e latin-ext, e escreve fontes/fontes.css com caminhos relativos.
# Assim o manual funciona sem internet na bancada.
import os, re, urllib.request, hashlib

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "fontes")
CSS_URL = ("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600"
           "&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600"
           "&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

os.makedirs(OUT, exist_ok=True)
css = get(CSS_URL).decode("utf-8")
blocks = re.findall(r"/\*\s*([\w-]+)\s*\*/\s*(@font-face\s*\{.*?\})", css, re.S)
keep, done = [], {}
for subset, block in blocks:
    if subset not in ("latin", "latin-ext"): continue
    url = re.search(r"url\((https://fonts\.gstatic\.com/[^)]+\.woff2)\)", block).group(1)
    fam = re.search(r"font-family:\s*'([^']+)'", block).group(1)
    wt = re.search(r"font-weight:\s*([\d ]+);", block).group(1).strip().replace(" ", "-")
    name = done.get(url) or "%s-%s-%s-%s.woff2" % (re.sub(r"\W+", "", fam), wt, subset, hashlib.md5(url.encode()).hexdigest()[:6])
    if url not in done:
        open(os.path.join(OUT, name), "wb").write(get(url)); done[url] = name
    keep.append("/* %s */\n%s" % (subset, block.replace(url, name)))
open(os.path.join(OUT, "fontes.css"), "w", encoding="utf-8").write(
    "/* Barlow Condensed, IBM Plex Sans, IBM Plex Mono e Source Serif 4: SIL Open Font License 1.1 (Google Fonts). */\n" + "\n".join(keep) + "\n")
total = sum(os.path.getsize(os.path.join(OUT, f)) for f in done.values())
print(len(done), "ficheiros de fonte,", round(total / 1024), "KB")
