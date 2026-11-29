import type { Lang } from '../i18n/site';

/**
 * Practical guides (SEO). Facts only: what WhatsApp limits are known, what the user can do,
 * what WhatMedia does. No quality figures (none are measured yet).
 */
export interface GuideSection {
  h: string;
  p?: string[];
  list?: string[];
}

export interface GuideText {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
}

export interface Guide {
  id: string;
  updated: string;
  fr: GuideText;
  en: GuideText;
}

export const guides: Guide[] = [
  {
    id: 'blurry-status',
    updated: '2026-11-29',
    fr: {
      slug: 'statut-whatsapp-flou',
      title: 'Pourquoi mes statuts WhatsApp sont flous (et comment l’éviter)',
      description:
        'Les causes d’un statut WhatsApp flou : fichier trop lourd, vidéo trop longue, couleurs HDR. Les réglages à vérifier et comment préparer ta vidéo.',
      intro:
        'Une vidéo nette dans ta galerie devient souvent floue une fois publiée en statut. Ce n’est pas ton téléphone : WhatsApp recompresse tout ce que tu publies. Tu ne peux pas l’empêcher, mais tu peux lui donner le meilleur fichier de départ possible.',
      sections: [
        {
          h: 'Ce qui se passe quand tu publies',
          p: [
            'WhatsApp réduit la taille de tes vidéos pour qu’elles se chargent vite chez tous tes contacts, même avec une connexion lente. Son algorithme exact n’est pas public. Ce qu’on sait : un fichier envoyé ne doit pas dépasser 16 Mo, et un statut a une durée maximale.',
            'Plus ton fichier dépasse ces limites, plus WhatsApp doit le réduire fortement, et plus l’image se dégrade : flou, blocs dans les zones sombres, visages qui bavent.',
          ],
        },
        {
          h: 'Les causes les plus fréquentes',
          list: [
            'Une vidéo filmée en 4K ou à 60 images par seconde : beaucoup trop lourde pour 16 Mo.',
            'Une vidéo longue publiée d’un bloc : le débit par seconde devient très faible.',
            'Une vidéo HDR d’iPhone : sans conversion, elle paraît délavée chez beaucoup de destinataires.',
            'Le réglage de WhatsApp « Qualité de chargement des médias » laissé sur « Standard ».',
          ],
        },
        {
          h: 'Les réglages à vérifier dans WhatsApp',
          list: [
            'Paramètres, Stockage et données, Qualité de chargement des médias : choisis « Qualité HD » si l’option existe.',
            'Au moment de publier, touche le bouton HD en haut de l’écran s’il apparaît.',
            'Publie avec une bonne connexion (Wi-Fi) : l’envoi peut être réduit sur un réseau faible.',
          ],
        },
        {
          h: 'Préparer ta vidéo avant de la publier',
          p: [
            'Le plus efficace est d’envoyer à WhatsApp un fichier qui respecte déjà ses limites : résolution 1080p au maximum, 30 images par seconde, moins de 16 Mo par partie, couleurs standard. Des parties courtes (30 secondes) gardent plus de débit par seconde, donc plus de netteté.',
            'C’est exactement ce que fait WhatMedia, gratuitement et directement sur ton téléphone : il découpe, redimensionne, convertit les couleurs HDR et vérifie que chaque partie reste sous 16 Mo.',
          ],
        },
      ],
    },
    en: {
      slug: 'blurry-whatsapp-status',
      title: 'Why are my WhatsApp statuses blurry (and how to avoid it)',
      description:
        'What makes a WhatsApp status blurry: file too heavy, video too long, HDR colours. The settings to check and how to prepare your video.',
      intro:
        'A sharp video in your gallery often turns blurry once posted as a status. It is not your phone: WhatsApp recompresses everything you post. You cannot stop it, but you can give it the best possible starting file.',
      sections: [
        {
          h: 'What happens when you post',
          p: [
            'WhatsApp shrinks your videos so they load fast for all your contacts, even on slow connections. Its exact algorithm is not public. What is known: a sent file must not exceed 16 MB, and a status has a maximum duration.',
            'The more your file exceeds these limits, the harder WhatsApp has to shrink it, and the more the picture degrades: blur, blocks in dark areas, smeared faces.',
          ],
        },
        {
          h: 'The most common causes',
          list: [
            'A video shot in 4K or at 60 frames per second: far too heavy for 16 MB.',
            'A long video posted in one piece: the bitrate per second becomes very low.',
            'An iPhone HDR video: without conversion it looks washed out for many viewers.',
            'WhatsApp’s “Media upload quality” setting left on “Standard”.',
          ],
        },
        {
          h: 'Settings to check in WhatsApp',
          list: [
            'Settings, Storage and data, Media upload quality: pick “HD quality” if the option exists.',
            'When posting, tap the HD button at the top of the screen if it appears.',
            'Post on a good connection (Wi-Fi): uploads may be reduced on a weak network.',
          ],
        },
        {
          h: 'Prepare your video before posting',
          p: [
            'The most effective step is to send WhatsApp a file that already respects its limits: 1080p at most, 30 frames per second, under 16 MB per part, standard colours. Short parts (30 seconds) keep more bitrate per second, so more sharpness.',
            'That is exactly what WhatMedia does, for free and right on your phone: it splits, resizes, converts HDR colours and checks that every part stays under 16 MB.',
          ],
        },
      ],
    },
  },
  {
    id: 'long-video-status',
    updated: '2026-11-29',
    fr: {
      slug: 'publier-video-longue-statut-whatsapp',
      title: 'Publier une vidéo longue en statut WhatsApp',
      description:
        'Comment publier une vidéo de plusieurs minutes en statut WhatsApp : la découper en parties de 30, 60 ou 90 secondes, garder la netteté et publier dans l’ordre.',
      intro:
        'Un statut WhatsApp a une durée maximale, qui a évolué selon les versions de l’application. Pour publier une vidéo plus longue, il faut la découper en plusieurs parties, publiées l’une après l’autre.',
      sections: [
        {
          h: 'Choisir la durée des parties',
          p: [
            'Chaque fichier envoyé reste limité à 16 Mo. Une partie de 30 secondes peut donc utiliser deux fois plus de débit par seconde qu’une partie de 60 secondes : l’image est plus nette.',
            'Choisis 30 secondes pour la meilleure netteté, 60 ou 90 secondes pour publier moins de statuts.',
          ],
        },
        {
          h: 'Éviter les coupures maladroites',
          list: [
            'Évite une dernière partie de 2 ou 3 secondes : mieux vaut des parties égales.',
            'Coupe d’abord le début et la fin inutiles : chaque seconde gardée consomme du débit.',
            'Numérote mentalement tes parties et publie-les dans l’ordre, pour que tes contacts les voient à la suite.',
          ],
        },
        {
          h: 'Le faire en quelques gestes avec WhatMedia',
          list: [
            'Ouvre WhatMedia et choisis ta vidéo.',
            'Si besoin, garde seulement le passage utile avec les poignées Début et Fin.',
            'Choisis la durée des parties : 30, 60 ou 90 secondes. WhatMedia équilibre les parties et évite les fins minuscules.',
            'Touche Optimiser, puis partage chaque partie dans ton statut, dans l’ordre.',
          ],
        },
      ],
    },
    en: {
      slug: 'post-long-video-whatsapp-status',
      title: 'Post a long video to WhatsApp status',
      description:
        'How to post a video of several minutes to WhatsApp status: split it into 30, 60 or 90 second parts, keep it sharp and post the parts in order.',
      intro:
        'A WhatsApp status has a maximum duration, which has changed across app versions. To post a longer video, you need to split it into several parts, posted one after another.',
      sections: [
        {
          h: 'Choose the part length',
          p: [
            'Each sent file is still limited to 16 MB. A 30 second part can therefore use twice the bitrate per second of a 60 second part: the picture is sharper.',
            'Choose 30 seconds for the best sharpness, 60 or 90 seconds to post fewer statuses.',
          ],
        },
        {
          h: 'Avoid awkward cuts',
          list: [
            'Avoid a last part of 2 or 3 seconds: equal parts are better.',
            'Trim the useless start and end first: every second kept uses bitrate.',
            'Keep track of your parts and post them in order, so your contacts see them one after another.',
          ],
        },
        {
          h: 'Do it in a few taps with WhatMedia',
          list: [
            'Open WhatMedia and pick your video.',
            'If needed, keep only the useful passage with the Start and End handles.',
            'Choose the part length: 30, 60 or 90 seconds. WhatMedia balances the parts and avoids tiny endings.',
            'Tap Optimize, then share each part to your status, in order.',
          ],
        },
      ],
    },
  },
  {
    id: 'iphone-hdr',
    updated: '2026-11-29',
    fr: {
      slug: 'video-iphone-delavee-whatsapp',
      title: 'Vidéo d’iPhone délavée sur WhatsApp : la cause et la solution',
      description:
        'Pourquoi une vidéo d’iPhone paraît grise ou délavée sur WhatsApp : le HDR (Dolby Vision, HLG). Comment le désactiver ou convertir la vidéo en couleurs standard.',
      intro:
        'Ta vidéo est éclatante sur ton iPhone mais grise, terne ou surexposée une fois publiée ? Le coupable est presque toujours le HDR, activé par défaut sur les iPhone récents.',
      sections: [
        {
          h: 'Pourquoi le HDR pose problème',
          p: [
            'Les iPhone récents filment en HDR (Dolby Vision ou HLG) : une plage de couleurs et de lumière plus large que la vidéo standard. Ton iPhone sait l’afficher, mais beaucoup d’écrans et d’applications ne l’interprètent pas correctement après recompression.',
            'Résultat : couleurs fades, ciel blanc, peau grise chez une partie de tes contacts.',
          ],
        },
        {
          h: 'Solution 1 : désactiver le HDR pour les prochaines vidéos',
          list: ['Réglages, Appareil photo, Enregistrer une vidéo : désactive « Vidéo HDR ».', 'Les vidéos déjà filmées restent en HDR.'],
        },
        {
          h: 'Solution 2 : convertir la vidéo en couleurs standard',
          p: [
            'Pour une vidéo déjà filmée, il faut la convertir en SDR (couleurs standard BT.709) avant de la publier. WhatMedia détecte automatiquement le HDR et fait cette conversion sur ton téléphone, en même temps que le découpage et le redimensionnement.',
            'Si le rendu ne te convient pas, le serveur de secours de WhatMedia propose une conversion de référence, avec ton accord, et supprime le fichier sous 15 minutes.',
          ],
        },
      ],
    },
    en: {
      slug: 'iphone-video-washed-out-whatsapp',
      title: 'iPhone video washed out on WhatsApp: the cause and the fix',
      description:
        'Why an iPhone video looks grey or washed out on WhatsApp: HDR (Dolby Vision, HLG). How to turn it off or convert the video to standard colours.',
      intro:
        'Your video looks vivid on your iPhone but grey, dull or overexposed once posted? The culprit is almost always HDR, turned on by default on recent iPhones.',
      sections: [
        {
          h: 'Why HDR is a problem',
          p: [
            'Recent iPhones record in HDR (Dolby Vision or HLG): a wider range of colour and light than standard video. Your iPhone can display it, but many screens and apps do not interpret it correctly after recompression.',
            'Result: dull colours, white skies, grey skin for some of your contacts.',
          ],
        },
        {
          h: 'Fix 1: turn HDR off for future videos',
          list: ['Settings, Camera, Record Video: turn off “HDR Video”.', 'Videos already recorded stay in HDR.'],
        },
        {
          h: 'Fix 2: convert the video to standard colours',
          p: [
            'For a video already recorded, it has to be converted to SDR (standard BT.709 colours) before posting. WhatMedia detects HDR automatically and does this conversion on your phone, together with splitting and resizing.',
            'If you are not happy with the result, the WhatMedia fallback server offers a reference conversion, with your consent, and deletes the file within 15 minutes.',
          ],
        },
      ],
    },
  },
];

export const guidePath = (g: Guide, lang: Lang) =>
  lang === 'fr' ? `/guides/${g.fr.slug}/` : `/en/guides/${g.en.slug}/`;
