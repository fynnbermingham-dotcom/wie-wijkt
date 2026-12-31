#!/bin/sh
# Maakt _site met een versienummer, zodat de quiz zichzelf ververst.
# Een ander icoon krijgt een andere URL; alleen dan pakt Chrome het nieuwe icoon op.
set -e
V=${1:?versie nodig}
I=$(sha1sum icons/icon-512.png | cut -c1-8)
rm -rf _site && mkdir _site
cp -r index.html engine.js manifest.webmanifest icons _site/
sed -i "s/VERSIE = 'los'/VERSIE = '$V'/; s/src=\"engine.js\"/src=\"engine.js?v=$V\"/; s/icon-180.png/icon-180.png?v=$I/" _site/index.html
sed -i "s/\(icon-[0-9]*\.png\)/\1?v=$I/" _site/manifest.webmanifest
printf '{"versie":"%s"}\n' "$V" > _site/versie.json
grep -q "VERSIE = '$V'" _site/index.html && grep -q "engine.js?v=$V" _site/index.html
