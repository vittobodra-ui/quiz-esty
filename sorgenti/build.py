#!/usr/bin/env python3
"""Unisce i file JSON delle prove in un unico dataset, lo valida e genera build/index.html."""
import json
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
CAMPI_FONTE = ["id", "sigla", "breve", "ente", "concorso", "prova", "anno", "chiave", "url"]
MATERIE = [
    {"id": "cost", "nome": "Diritto costituzionale e pubblico", "diritto": True},
    {"id": "amm", "nome": "Diritto amministrativo ed enti locali", "diritto": True},
    {"id": "bc", "nome": "Leggi su beni culturali e biblioteche", "diritto": True},
    {"id": "dap", "nome": "Diritto d’autore e privacy", "diritto": True},
    {"id": "bib", "nome": "Biblioteconomia", "diritto": False},
    {"id": "arc", "nome": "Archivistica", "diritto": False},
    {"id": "ing", "nome": "Inglese", "diritto": False},
    {"id": "sto", "nome": "Storia e cultura generale", "diritto": False},
]


def carica(cartella: Path):
    fonti, domande, aperte = [], [], []
    for p in sorted(cartella.glob("*.json")):
        d = json.loads(p.read_text(encoding="utf-8"))
        fonti.append(d["fonte"])
        domande.extend(d.get("domande", []))
        aperte.extend(d.get("aperte", []))
    ordine = [f["id"] for f in fonti]
    pref = json.loads((cartella / "_ordine.txt").read_text()) if (cartella / "_ordine.txt").exists() else ordine
    fonti.sort(key=lambda f: pref.index(f["id"]) if f["id"] in pref else 999)
    return {"materie": MATERIE, "fonti": fonti, "domande": domande, "aperte": aperte}


def valida(dati):
    errori = []
    ids_fonti = set()
    for f in dati["fonti"]:
        for c in CAMPI_FONTE:
            if c not in f:
                errori.append(f"fonte {f.get('id')}: manca {c}")
        if f["id"] in ids_fonti:
            errori.append(f"fonte duplicata {f['id']}")
        ids_fonti.add(f["id"])
    visti = set()
    for q in dati["domande"]:
        qid = q.get("id")
        if qid in visti:
            errori.append(f"id duplicato {qid}")
        visti.add(qid)
        if q.get("f") not in ids_fonti:
            errori.append(f"{qid}: fonte sconosciuta {q.get('f')}")
        if not isinstance(q.get("n"), int):
            errori.append(f"{qid}: numero non intero")
        if not str(q.get("t", "")).strip():
            errori.append(f"{qid}: testo vuoto")
        if q.get("m") not in {m["id"] for m in MATERIE}:
            errori.append(f"{qid}: materia mancante")
        o = q.get("o")
        if not isinstance(o, list) or not (2 <= len(o) <= 6) or any(not str(x).strip() for x in o):
            errori.append(f"{qid}: opzioni non valide")
        elif len(set(o)) != len(o):
            errori.append(f"{qid}: opzioni ripetute")
        r, k = q.get("r"), q.get("k")
        if r is None:
            if k is not None:
                errori.append(f"{qid}: k senza risposta")
        else:
            if not isinstance(r, int) or not (0 <= r < len(o or [])):
                errori.append(f"{qid}: risposta fuori intervallo")
            if k not in ("u", "p"):
                errori.append(f"{qid}: k deve essere 'u' o 'p'")
    for a in dati["aperte"]:
        aid = a.get("id")
        if aid in visti:
            errori.append(f"id duplicato {aid}")
        visti.add(aid)
        if a.get("f") not in ids_fonti:
            errori.append(f"{aid}: fonte sconosciuta {a.get('f')}")
        if not str(a.get("t", "")).strip():
            errori.append(f"{aid}: testo vuoto")
        if a.get("m") not in {m["id"] for m in MATERIE}:
            errori.append(f"{aid}: materia mancante")
    return errori


def main():
    cartella = BASE / (sys.argv[1] if len(sys.argv) > 1 else "data")
    uscita = BASE / "build" / (sys.argv[2] if len(sys.argv) > 2 else "index.html")
    dati = carica(cartella)
    err = valida(dati)
    if err:
        print("ERRORI DI VALIDAZIONE:")
        for e in err:
            print(" -", e)
        sys.exit(1)
    js = json.dumps(dati, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    html = (BASE / "template.html").read_text(encoding="utf-8").replace("/*__DATI__*/", js, 1)
    uscita.write_text(html, encoding="utf-8")
    tot = len(dati["domande"])
    uff = sum(1 for q in dati["domande"] if q.get("k") == "u")
    prop = sum(1 for q in dati["domande"] if q.get("k") == "p")
    print(f"OK {uscita.name}: {len(dati['fonti'])} fonti, {tot} a scelta multipla ({uff} ufficiali, {prop} proposte, {tot-uff-prop} senza chiave), {len(dati['aperte'])} aperte, {len(html)//1024} KB")
    for m in MATERIE:
        print(f"   {m['id']:<4} {sum(1 for q in dati['domande'] if q['m']==m['id']):>4} mc {sum(1 for a in dati['aperte'] if a['m']==m['id']):>3} aperte  {m['nome']}")
    for f in dati["fonti"]:
        n = sum(1 for q in dati["domande"] if q["f"] == f["id"])
        na = sum(1 for a in dati["aperte"] if a["f"] == f["id"])
        print(f"   {f['id']:<6} {n:>4} mc {na:>3} aperte  {f['breve']}")


if __name__ == "__main__":
    main()
