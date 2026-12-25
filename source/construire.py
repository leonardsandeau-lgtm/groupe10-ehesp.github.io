#!/usr/bin/env python3
"""Assemble l'appli « Premier poste » en une seule page, dans publie/.

page.html contient des repères {{chemin}} : chacun est remplacé par le fichier du même nom.
L'ordre des scripts est donc celui de page.html. Usage : python3 construire.py
"""
import base64, hashlib, pathlib, re, shutil

ICI = pathlib.Path(__file__).parent
SORTIE = ICI / "publie"
POLICES = (("Jost", "100 900", "jost.woff2"), ("Nunito Sans", "200 1000", "nunito-sans.woff2"))


def polices():
    regle = '@font-face{{font-family:"{}";font-weight:{};font-display:swap;src:url(data:font/woff2;base64,{}) format("woff2")}}\n'
    return "".join(regle.format(n, g, base64.b64encode((ICI / "polices" / f).read_bytes()).decode()) for n, g, f in POLICES)


def remplace(m):
    cle = m[1]
    if cle == "version":
        return m[0]
    return polices() if cle == "polices" else (ICI / cle).read_text()


def construit():
    page = re.sub(r"\{\{([a-z0-9/.-]+)\}\}", remplace, (ICI / "page.html").read_text())
    version = hashlib.sha1(page.encode()).hexdigest()[:8]
    shutil.rmtree(SORTIE, ignore_errors=True)
    shutil.copytree(ICI / "fixe", SORTIE)
    (SORTIE / "index.html").write_text(page.replace("{{version}}", version))
    sw = SORTIE / "sw.js"
    sw.write_text(sw.read_text().replace("{{version}}", version))
    return version


if __name__ == "__main__":
    print("version", construit(), "|", (SORTIE / "index.html").stat().st_size // 1024, "Ko")
