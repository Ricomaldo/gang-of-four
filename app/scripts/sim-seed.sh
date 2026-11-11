#!/usr/bin/env bash
# Injecte l'historique de démo dans le simulateur iOS démarré, puis relance GANG.
# Pré-requis : GANG installé sur le simulateur (build Release, cf. contrat 0.3 §Outillage).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
bundle=com.irim.gangoffour
data="$(xcrun simctl get_app_container booted "$bundle" data)"
store="$data/Library/Application Support/$bundle/RCTAsyncLocalStorage_V1"
xcrun simctl terminate booted "$bundle" 2>/dev/null || true
mkdir -p "$store"
node "$here/seed-demo-vrac.js" > "$store/$(printf '%s' 'gof:vrac' | md5 -q)"
python3 - "$store/manifest.json" <<'PY'
import json, os, sys
m = sys.argv[1]
man = json.load(open(m)) if os.path.exists(m) else {}
man['gof:vrac'] = None  # valeur > 1 Ko : stockée dans le fichier md5(clé)
json.dump(man, open(m, 'w'))
PY
xcrun simctl launch booted "$bundle" >/dev/null
echo "vrac de démo injecté (7 parties, gang Eric · Damien · Pierre · Bruno)"
