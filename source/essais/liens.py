#!/usr/bin/env python3
"""Ouvre chaque adresse écrite dans l'appli et signale celles qui ne répondent plus. Usage : python3 essais/liens.py"""
import concurrent.futures as cf, pathlib, re, subprocess, sys
from collections import Counter

R = pathlib.Path(__file__).parent.parent
texte = (R / "publie/index.html").read_text()
URL = {u.replace("&amp;", "&").rstrip(".,;)") for u in re.findall(r'https?://[^\s"\'`<>\\]+', texte)}
URL = sorted(u for u in URL if "${" not in u and "w3.org" not in u and not u.endswith("="))


def va(u):
    c = ["curl", "-sL", "-o", "/dev/null", "-m", "25", "--compressed", "-A",
         "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36", "-w", "%{http_code} %{url_effective}", u]
    for _ in range(2):
        s = subprocess.run(c, capture_output=True, text=True).stdout.split(" ", 1)
        if s[0] == "200":
            break
    return u, s[0], s[1] if len(s) > 1 else ""


def existe(u):
    """Le nom de domaine est-il encore déclaré ? Sépare un site mort d'un site qui refuse les robots."""
    hote = u.split("/")[2]
    s = subprocess.run(["curl", "-s", "-m", "10", f"https://dns.google/resolve?name={hote}&type=A"], capture_output=True, text=True).stdout
    return '"Status":0' in s and '"data"' in s


with cf.ThreadPoolExecutor(12) as X:
    L = list(X.map(va, URL))
print(len(L), "adresses", dict(Counter(c for _, c, _ in L)))
morts = []
for u, c, _ in L:
    if c == "200":
        continue
    mort = c in ("404", "410") or c == "000" and not existe(u)
    morts += [u] * mort
    print("MORT  " if mort else "refus ", c, u)
print(len(morts), "liens morts. « refus » : le serveur existe mais refuse les robots, à ouvrir à la main.")
sys.exit(bool(morts))
