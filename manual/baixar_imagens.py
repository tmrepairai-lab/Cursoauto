# Descarrega as miniaturas do Wikimedia Commons listadas em imagens/*.json para img/.
# Só aceita endereços de upload.wikimedia.org e respostas que sejam imagens.
import os, re, json, glob, time, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import local_name, migrar_imagens, ROOT

UA = "ManualEletronicaBuilder/1.0 (personal study project)"
os.makedirs(os.path.join(ROOT, "img"), exist_ok=True)
migrar_imagens()
ok = falhou = ja = 0; total = 0
for p in sorted(glob.glob(os.path.join(ROOT, "imagens", "*.json"))):
    try: data = json.load(open(p, encoding="utf-8"))
    except Exception as e:
        print("manifesto inválido", p, e); continue
    for name, v in data.items():
        name = name.replace("File:", "").strip()
        url = v.get("thumb") or ""
        if not (url.startswith("https://upload.wikimedia.org/") or url.startswith("https://thumb.wikimedia.org/")):
            print("ignorado (endereço)", name); falhou += 1; continue
        url = re.sub(r"/(\d{3,4})px-", "/960px-", url) if re.search(r"/(\d{3,4})px-", url) else url
        dest = os.path.join(ROOT, "img", local_name(name, v.get("thumb", "")))
        if os.path.exists(dest) and os.path.getsize(dest) > 0:
            ja += 1; continue
        urls = [url, v["thumb"], re.sub(r"/(\d{3,4})px-", "/500px-", url), url]
        for tent in range(4):
            try:
                req = urllib.request.Request(urls[tent], headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=30) as r:
                    ct = r.headers.get("Content-Type", "")
                    body = r.read(5_000_000)
                if not ct.startswith("image/"):
                    raise ValueError("não é imagem: " + ct)
                open(dest, "wb").write(body); ok += 1; total += len(body); break
            except Exception as e:
                if tent == 3:
                    print("falhou", name, e); falhou += 1
                time.sleep(15 * (tent + 1))
        time.sleep(2.0)
print(f"descarregadas {ok}, já existiam {ja}, falharam {falhou}, {round(total/1048576,1)} MB")
