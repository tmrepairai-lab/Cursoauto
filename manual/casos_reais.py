# Escolhe casos reais da base do repositório conhecimento-eletronica para as lições do N6
# e para as páginas por família de ECU, e grava manual/casos-reais.json (que o build.py usa).
#
#   py casos_reais.py CAMINHO_DO_CONHECIMENTO_ELETRONICA
#
# Os casos vêm de vídeos de reparação (transcrição automática). Mostra-se sempre a fonte
# (canal e minuto do vídeo) e se a causa foi confirmada no próprio vídeo.
import csv, json, os, re, sys, unicodedata, collections, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
POR_LICAO = 6      # casos mostrados por lição
POR_ECU = 8        # casos mostrados por família de ECU

# lição -> (temas da base, expressão que o caso tem de ter; None = qualquer caso dos temas)
MAPA = {
  "6.1.1": (["ecu-reparacao"], r"abr|caixa|tampa|cola|selant|verniz"),
  "6.1.2": (["ecu-reparacao"], r"regulador|processador|micro|driver|eeprom|flash|cristal"),
  "6.1.3": (["ecu-reparacao", "painel-automovel", "carroceria-conforto-bcm"], r"solda|fissur|condensador|vibra|termic"),
  "6.1.4": (["simulacao-ecu-bancada"], None),
  "6.1.5": (["ecu-reparacao", "painel-automovel", "carroceria-conforto-bcm"], r"\bbga\b|reball|reflow|processador.*sold|sold.*processador"),
  "6.2.1": (["ecu-reparacao"], r"alimenta|regulador|\b5 ?v\b|nao liga|sem comunica|morta|tle|\bl9"),
  "6.2.2": (["ecu-reparacao", "sistema-combustivel"], r"driver|etapa|mosfet|transistor|igbt|saida.*injet|injet.*(ecu|centralin|driver)"),
  "6.2.3": (["circuitos-sensores-5v", "ecu-reparacao"], r"\b5 ?v\b|referencia|alimentacao (do|dos|de) sensor|massa de sensor"),
  "6.2.4": (["ecu-reparacao", "carroceria-conforto-bcm", "painel-automovel", "abs-sensores-roda"], r"agua|humid|corros|oxid|infiltr|liquido"),
  "6.2.5": (["ecu-reparacao", "programadores-memorias-ecu"], r"bosch|\bedc|\bme ?7|\bmed ?17|siemens|continental|simos|\bsid ?8|delphi|\bdcm"),
  "6.2.6": (["ecu-reparacao", "programadores-memorias-ecu", "sensores-atuadores-motor"], r"\bsid ?8|marelli|\biaw\b|\bmjd|delphi|\bdcm|denso"),
  "6.2.7": (["ecu-reparacao", "carroceria-conforto-bcm", "painel-automovel"], r"pista|queimad|etapa|via\b|jumper|ponte de fio"),
  "6.2.8": (["ecu-reparacao", "simulacao-ecu-bancada"], r"prova de estrada|em estrada|na bancada|validar|depois da reparac|apos (a )?reparac"),
  "6.3.1": (["abs-sensores-roda", "travoes"], r"modulo|bomba|valvula|hidraul|esp"),
  "6.3.2": (["abs-sensores-roda", "travoes"], r"solda|bobina|valvula|pino|ligac|fissur|bomba"),
  "6.3.3": (["abs-sensores-roda", "travoes"], r"sensor"),
  "6.3.4": (["abs-sensores-roda", "travoes"], r"bosch|\bate\b|continental|trw|\bmk ?\d|modulo"),
  "6.4.1": (["painel-automovel"], None),
  "6.4.2": (["carroceria-conforto-bcm", "vidros-eletricos"], r"bcm|bsi|modulo|centralin|rele|fecho|porta|vidro|conforto"),
  "6.4.3": (["painel-automovel", "carroceria-conforto-bcm"], r"vw|volkswagen|seat|skoda|audi|peugeot|citroen|bmw|renault|opel|fiat|ford"),
  "6.4.4": (["carroceria-conforto-bcm", "cablagem-quedas-tensao"], r"xenon|balastro|\bled\b|farol|farois|ilumina|luzes (de|do|da) (presen|travag|marcha|nevoeiro|posic)"),
  "6.5.1": (["transmissao-automatica-tcm", "mecanica-transmissao"], r"mecatron|dsg|tcm|caixa automatica|solenoide|valvula|modulo"),
  "6.5.2": (["corpo-borboleta-ralenti", "sensores-atuadores-motor"], r"borboleta|turbo|egr|atuador|actuador|geometria"),
  "6.5.3": (["climatizacao-automovel", "suspensao-direcao", "sistema-combustivel", "sensores-atuadores-motor"], r"bldc|sem escovas|ventoinha|ventilador|bomba eletrica|bomba de agua eletrica|direcao assistida eletrica|eps\b|motor eletrico"),
  "6.5.4": (["airbag-srs"], None),
  "6.5.5": (["carroceria-conforto-bcm", "painel-automovel"], r"radio|auto-?radio|navega|ecra|multimedia|infotain|altifalante|som\b"),
  "6.5.6": (["ignicao", "sensores-atuadores-motor", "carga-arranque-bateria", "ecu-reparacao", "cablagem-quedas-tensao"], r"vela.{0,20}incandesc|velas de aquecimento|pre-?aquec|incandescencia|glow"),
  "6.6.1": (["programadores-memorias-ecu"], None),
  "6.6.2": (["chaves-transponder-chaveiro", "programadores-memorias-ecu"], r"imobil|immo|transponder|chave"),
  "6.6.3": (["programadores-memorias-ecu", "chaves-transponder-chaveiro", "ecu-reparacao"], r"clon|substitu|virgem|usad|adapt|codifica"),
  "6.7.1": (["programadores-memorias-ecu", "scanner-bidirecional"], r"mapa|remap|calibra|software|stage|reprogram"),
  "6.7.2": (["simulacao-ecu-bancada"], r"bancada|simul"),
  "6.7.3": (["programadores-memorias-ecu"], r"checksum|soma|corromp|integridade|ficheiro|dump|leitura"),
  "6.8.1": (["veiculos-hibridos-hv"], None),
  "6.10.1": (["ecu-reparacao", "painel-automovel", "carroceria-conforto-bcm", "abs-sensores-roda"], r"\b(cj|cy|ck|cg)\s?\d{3}|\bl9\d{3}|\btle\s?\d{4}|\b30\d{3}\b"),
  "6.10.2": (["programadores-memorias-ecu", "ecu-reparacao"], r"ktag|k-tag|kess|autotuner|flex|foxflash|pcmflash|xprog|orange ?5|upa|vvdi|boot|bdm|jtag|bench"),
}

def norm(s):
    s = unicodedata.normalize("NFD", s or "").encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", s.lower())

def corta(s, n=320):
    s = re.sub(r"\s+", " ", (s or "").strip())
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"

def confirmado(r):
    c = norm(r["confirmado"])
    return bool(c) and not re.match(r"(nao|sem|desconhec|incert)", c)

def pontos(r):
    p = 0
    if confirmado(r): p += 3
    if re.search(r"\d", r["medicoes"] or ""): p += 2
    if r["solucao"] and not norm(r["solucao"]).startswith("nao detalh"): p += 1
    if r["cat_causa"] and r["cat_causa"] != "sem categoria": p += 1
    if r["marca"] and "nao" not in norm(r["marca"]): p += 1
    return p

def texto(r):
    return norm(" ".join(r[k] for k in ("modelo", "sistema", "sintoma", "causa", "solucao")))

def caso(r):
    t = int(float(r["t_seg"] or 0))
    return {
        "aparelho": corta(" ".join(x for x in (r["marca"], r["modelo"]) if x), 140),
        "sistema": corta(r["sistema"], 140),
        "sintoma": corta(r["sintoma"]),
        "medicoes": corta(r["medicoes"]),
        "causa": corta(r["causa"]),
        "solucao": corta(r["solucao"]),
        "confirmado": corta(r["confirmado"], 200),
        "ok": confirmado(r),
        "canal": r["canal"],
        "video": r["video_id"],
        "t": t,
    }

def escolhe(linhas, n, rx=None):
    bonus = lambda r: 4 if rx and re.search(rx, norm(r["causa"])) else 0
    linhas = sorted(linhas, key=lambda r: -(pontos(r) + bonus(r)))
    out, vistos = [], set()
    for r in linhas:
        if r["video_id"] in vistos: continue
        vistos.add(r["video_id"]); out.append(caso(r))
        if len(out) == n: break
    return out

def resumo(linhas, n, rx=None):
    c = collections.Counter(r["cat_causa"] for r in linhas if r["cat_causa"] and r["cat_causa"] != "sem categoria")
    return {"total": len(linhas), "causas": c.most_common(5), "casos": escolhe(linhas, n, rx)}

def main():
    if len(sys.argv) < 2: sys.exit(__doc__ or "uso: py casos_reais.py CAMINHO_DO_CONHECIMENTO_ELETRONICA")
    base = sys.argv[1]
    todos = list(csv.DictReader(open(os.path.join(base, "casos", "todos.csv"), encoding="utf-8"), delimiter=";"))
    auto = [r for r in todos if r["area"] == "6" and not r["repetido"]]
    for r in auto: r["_t"] = texto(r)
    out = {"_leia": "Gerado por casos_reais.py a partir de casos/todos.csv do repositório conhecimento-eletronica. Não editar à mão.",
           "gerado": datetime.date.today().isoformat(), "base": len(auto), "licoes": {}, "ecus": {}}
    for lid, (temas, rx) in MAPA.items():
        sel = [r for r in auto if r["tema"] in temas and (rx is None or re.search(rx, r["_t"]))]
        if sel: out["licoes"][lid] = resumo(sel, POR_LICAO, rx)
    fam = json.load(open(os.path.join(ROOT, "ecus.json"), encoding="utf-8"))["familias"]
    for f in fam:
        sel = [r for r in auto if re.search(f["re"], r["_t"]) and (not f.get("exigir") or re.search(f["exigir"], norm(r["sistema"] + " " + r["causa"])))]
        if sel: out["ecus"][f["id"]] = resumo(sel, POR_ECU, f["re"])
    p = os.path.join(ROOT, "casos-reais.json")
    json.dump(out, open(p, "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=1)
    print("casos-reais.json:", len(out["licoes"]), "lições,", len(out["ecus"]), "famílias de ECU, base de", len(auto), "casos de automóvel")
    for k, v in out["licoes"].items(): print(" ", k, v["total"], len(v["casos"]))
    for k, v in out["ecus"].items(): print(" ecu", k, v["total"], len(v["casos"]))

if __name__ == "__main__":
    main()
