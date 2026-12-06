# Générateur d'affiches Facebook Voyage Facile

1. Décompresser les photos : `mkdir -p /tmp/vf-www && unzip -q -o $(ls app/www-*.zip | sort | tail -1) -d /tmp/vf-www`
2. Écrire un fichier JSON (liste) avec pour chaque affiche : id, photo (nom dans img/, ex. "dubai.jpg"), mode ("card" pour les petites photos 420-640 px, rien pour hero/hajj/visa/vols/hotel/assurance), pos (optionnel), chip, kick, title (HTML, `<span class="o">mot</span>` en orange, `&nbsp;` pour éviter les coupures), sub, cta (optionnel).
3. `python3 pub/generateur/make.py fichier.json` → PNG dans /tmp/vf-out (1080×1350).
4. Convertir en JPG qualité 92 dans `pub/fb-<id>.jpg`, commit + push sur main.
5. Image publique : https://raw.githubusercontent.com/amodgroup031-cloud/Voyage-facile-web/main/pub/fb-<id>.jpg

Règles : marque INTERNATIONALE, ne jamais mentionner Conakry ni la Guinée ; jamais le numéro de téléphone sur l'affiche ; pas de prix inventés ; pas d'images générées par IA (seulement les vraies photos de img/).
