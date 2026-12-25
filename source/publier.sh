#!/bin/bash
# Met l'appli en ligne : essais, copie, envoi, puis contrôle de la version servie. Usage : bash publier.sh "ce qui change"
set -e; cd "$(dirname "$0")"; ICI=$PWD; DEPOT=${DEPOT:-/home/claude/groupe10-ehesp.github.io}
[ -n "$1" ] || { echo "Il manque le message."; exit 1; }
bash essais/tout.sh
cd "$DEPOT"; git fetch -q; [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "Le dépôt a changé en ligne : à récupérer d'abord."; exit 1; }
cp "$ICI"/publie/* .; mkdir -p premier-poste; cp "$ICI"/publie/* premier-poste/; ls falc.html README.md >/dev/null
rm -rf source; mkdir source; (cd "$ICI"; git ls-files -z | xargs -0 tar c) | tar x -C source
git add -A; git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1"; git push -q origin main; git log --oneline -1
V=$(grep -oE 'P\+"[0-9a-f]{8}' sw.js | cut -c4-); U=https://leonardsandeau-lgtm.github.io/groupe10-ehesp.github.io
for i in $(seq 12); do sleep 20; for a in "" premier-poste/; do curl -s "$U/${a}sw.js?$RANDOM" | grep -q "$V" || continue 2; done; curl -s "$U/premier-poste/?$RANDOM" | cmp -s - premier-poste/index.html && echo "En ligne : $V" && exit 0; done
echo "Pas encore en ligne : $V"; exit 1
