#!/bin/bash
# Tous les essais, du plus rapide au plus long. S'arrête à la première erreur.
set -e; cd "$(dirname "$0")/.."
python3 construire.py
node essais/code.cjs
node essais/tutoriel.cjs; node essais/tutoriel.cjs 1440 900
node essais/rendez-vous.cjs
node essais/saisons.cjs 390 844
node essais/saisons.cjs 390 844 service
node essais/revue.cjs
node essais/ancienne-partie.cjs
node essais/sauvegardes.cjs
node essais/coherence.js
node essais/musique.js
node essais/constructions.cjs; node essais/constructions.cjs 1440 900
node essais/onglets.cjs 150
node essais/jouabilite.cjs
node essais/parties.cjs 3
S=attendre,complet node essais/equilibre.js 20
echo "Tout est bon."
