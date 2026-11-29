# Mesures de qualité réelles

La page `/mesures` du site n'affiche des chiffres que s'ils viennent de vrais allers-retours par WhatsApp. Ce dossier contient l'outil qui les calcule.

- `roundtrip.mjs` : la mesure réelle, à partir de fichiers passés par WhatsApp. C'est le seul outil autorisé à remplir `packages/config/src/measurements.json`.
- `measure.mjs` : une simulation locale (aucun fichier ne passe par WhatsApp). Utile pour régler la chaîne, jamais publiée.

## Ce qu'il faut

- Deux téléphones avec WhatsApp (A publie, B regarde), ou un téléphone et WhatsApp Web.
- ffmpeg avec `libvmaf` et `zscale` sur l'ordinateur (`ffmpeg -filters | grep -E "libvmaf|zscale"`).
- 5 à 10 clips de 20 à 30 secondes, filmés par toi (pas de contenu protégé) : visage, sport, nuit, texte à l'écran, une vidéo HDR d'iPhone.

Des clips de 30 secondes au plus donnent une seule partie WhatMedia, ce qui garde la comparaison simple. Ne recadre pas et ne coupe pas dans WhatMedia pour ces mesures.

## Pas à pas, pour chaque clip

1. Crée un dossier par clip, par exemple `mesures/visage-interieur/`.
2. Copie le fichier filmé dans ce dossier sous le nom `original.mov` (ou `.mp4`), sans le modifier.
3. Sur le téléphone A, publie l'original tel quel en statut. Active le bouton HD s'il apparaît.
4. Sur le téléphone B, ouvre ce statut et enregistre la vidéo reçue. Copie-la dans le dossier sous le nom `direct.mp4`.
5. Sur le téléphone A, passe l'original dans WhatMedia (préréglage Statut HD), puis publie le résultat en statut, avec les mêmes réglages qu'à l'étape 3.
6. Sur le téléphone B, enregistre cette vidéo reçue sous le nom `whatmedia.mp4`.
7. Facultatif : ajoute `info.json` avec `{ "name": "Visage en intérieur", "type": "iPhone 15, 1080p, SDR" }`.

Note la version de WhatsApp (Paramètres, Aide) et le téléphone utilisé.

## Calcul

```bash
node tools/quality/roundtrip.mjs mesures --whatsapp "2.25.x iOS, HD activé"
```

Le résultat est écrit dans `tools/quality/out/measurements.json` pour relecture. Vérifie les chiffres clip par clip. Pour les publier :

```bash
node tools/quality/roundtrip.mjs mesures --whatsapp "2.25.x iOS, HD activé" --write
pnpm test
```

`--write` remplace `packages/config/src/measurements.json`. Le site et l'app affichent alors les mesures au prochain déploiement, avec la date et la version de WhatsApp.

## Comment c'est calculé

Les deux fichiers reçus sont comparés à l'original, ramenés à la taille d'affichage de l'original, à 30 images par seconde, sur leur durée commune. Une vidéo HDR est d'abord convertie en SDR BT.709 (courbe Hable), comme le fait WhatMedia. Le script calcule VMAF (modèle par défaut de libvmaf), SSIM et PSNR, et lit le débit des fichiers reçus.

Si WhatMedia ne fait pas mieux sur un clip, le chiffre est publié tel quel. Refais la campagne après chaque grosse mise à jour de WhatsApp.
