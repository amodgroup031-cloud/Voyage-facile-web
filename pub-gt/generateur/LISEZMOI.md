# Générateur d'affiches Facebook GUINEE TOURS AND TRAVELS SARL

Même méthode que pub/generateur (Voyage Facile), mais aux couleurs vert et or de GUINEE TOURS :
1. `mkdir -p /tmp/vf-www && unzip -q -o $(ls app/www-*.zip | sort | tail -1) -d /tmp/vf-www` (vraies photos dans img/ ; "arafat-real.jpg" est dans ce dossier).
2. JSON (liste) : id, photo, mode ("card" pour les petites photos), pos, chip, kick, title (`<span class="o">mot</span>` en or), sub, cta.
3. `python3 pub-gt/generateur/make_gt.py fichier.json` → PNG dans /tmp/gt-out.
4. JPG qualité 92 dans `pub-gt/<id>.jpg`, commit + push sur main.
5. Image publique : https://raw.githubusercontent.com/amodgroup031-cloud/Voyage-facile-web/main/pub-gt/<id>.jpg

Règles : jamais de numéro sur l'affiche ; pas de prix inventés ; pas d'images générées par IA ; aucune mention d'outils d'IA.
