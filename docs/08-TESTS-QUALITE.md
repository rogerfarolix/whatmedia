# 08 — Tests et mesure de la qualité

## 1. Pyramide de tests

| Niveau | Outil | Couverture |
|---|---|---|
| Unitaires | Vitest | `plan()`, calcul de débit, découpage, détection HDR à partir de métadonnées, schémas Zod — **objectif 95 % sur `packages/core/src/plan.ts`** |
| Intégration navigateur | Vitest browser mode / Playwright | Pipeline complet sur clips de test (Chromium + WebKit) : sortie lisible, durée, taille < budget, tags couleur BT.709 |
| API | Vitest + `fastify.inject` | Validation, 413/415/429, consentement obligatoire, suppression, purge |
| E2E | Playwright | Parcours complet `/app` (WebKit mobile émulé iPhone + Chromium Android émulé), mode hors ligne, partage mocké |
| Appareil réel | Checklist manuelle | iPhone (iOS 17, 18, 26), Android milieu de gamme |
| Performance | Lighthouse CI | Landing ≥ 95 ; budget JS `/app` |
| Accessibilité | axe-core dans Playwright | 0 violation sérieuse |

## 2. Corpus de test (`tools/quality/corpus/`)

Clips libres de droits ou tournés par l'équipe (jamais de contenu tiers protégé) :
- `iphone-hdr-4k60-hevc.mov` (HLG + Dolby Vision)
- `iphone-sdr-1080p30-h264.mp4`
- `android-1080p30-h264.mp4`
- `screen-recording.mp4`
- `low-light-noisy.mp4` (bruit = cas difficile)
- `fast-motion-sport.mp4`
- `talking-head-vertical.mp4`
- `long-3min.mp4`
- `rotated-90.mov`
- photos : `heic-portrait.heic`, `jpeg-12mp.jpg`, `png-screenshot.png`

Les fichiers lourds sont stockés via Git LFS ou en asset de release ; le dépôt contient un `corpus.json` (nom, URL, sha256, licence).

## 3. Protocole de mesure WhatsApp (la preuve)

But : savoir ce que WhatsApp fait **réellement** et calibrer les presets.

1. Pour chaque clip du corpus et chaque variante (A = fichier brut, B = chaque preset WhatMedia) :
2. Publier en statut depuis un iPhone de test (compte dédié), réglage « Qualité de chargement : HD » activé et désactivé.
3. Récupérer le fichier tel que diffusé : depuis un second compte de test qui voit le statut (enregistrement du média reçu), ou via WhatsApp Web (fichier média reçu). Documenter la méthode exacte utilisée dans le rapport.
4. Ranger les fichiers par clip (`original.*`, `direct.mp4`, `whatmedia.mp4`) et lancer `node tools/quality/roundtrip.mjs <dossier> --whatsapp "<version>"`. Le pas à pas détaillé est dans `tools/quality/README.md`.
5. Le script compare chaque fichier reçu à l'original (taille d'affichage de l'original, 30 i/s, durée commune) avec `libvmaf`, SSIM et PSNR. Les sources HDR sont d'abord converties en SDR BT.709 (courbe Hable), comme la chaîne serveur (`03 §5`).
6. Après relecture, `--write` remplace `packages/config/src/measurements.json` (schéma `measurementsSchema`, `status: "published"`, `method: "whatsapp-roundtrip"`).
7. Décision : un preset n'est conservé que s'il améliore le VMAF médian **et** n'est jamais pire de plus de 2 points sur un clip. On cherche aussi le « point fixe » : le format que WhatsApp ne réencode plus (débit reçu ≈ débit envoyé).
8. Rejouer la campagne à chaque mise à jour majeure de WhatsApp (tâche mensuelle dans la roadmap) ; la page `/mesures` affiche la date.

> **Aucun chiffre n'est publié avant d'être mesuré.** `tools/quality/measure.mjs` n'est qu'une simulation locale et n'écrit jamais dans la configuration.

## 4. Checklist appareil réel (avant chaque release)

- [ ] Installation PWA iOS : icône, nom « WhatMedia », écran de lancement, pas de barre Safari
- [ ] Vidéo HDR 4K 60 i/s de 2 min → 2 à 4 segments, couleurs correctes, partage → WhatsApp → Mon statut OK
- [ ] Verrouillage de l'écran en plein traitement → reprise propre
- [ ] Mode avion après installation → l'app s'ouvre et traite en local
- [ ] Photo HEIC → JPEG correcte, orientation correcte
- [ ] Fichier non pris en charge → message clair + proposition serveur
- [ ] VoiceOver : parcours complet possible
