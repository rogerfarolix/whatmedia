/**
 * Site map and shared strings for the landing, in French (default) and English.
 * Every page is declared once here: navigation, language switch, hreflang, canonical URLs and the
 * XML sitemap are all derived from this table, so a page can never be missing from one of them.
 */
export type Lang = 'fr' | 'en';
/** Languages with at least a home page. Portuguese and Spanish have the home page only; their
 * links lead to the English pages. */
export type SiteLang = Lang | 'pt' | 'es';
export const SITE_LANGS: SiteLang[] = ['fr', 'en', 'pt', 'es'];
export const LANG_NAMES: Record<SiteLang, string> = { fr: 'Français', en: 'English', pt: 'Português', es: 'Español' };
export const OG_LOCALES: Record<SiteLang, string> = { fr: 'fr_FR', en: 'en_US', pt: 'pt_BR', es: 'es_ES' };
/** Language of the full pages a SiteLang links to */
export const pageLang = (lang: SiteLang): Lang => (lang === 'fr' ? 'fr' : 'en');
/** Home page of each language */
export const homes: Record<SiteLang, string> = { fr: '/', en: '/en/', pt: '/pt/', es: '/es/' };

export const SITE_URL = 'https://whatmedia.nealix.org';
export const REPO_URL = 'https://github.com/rogerfarolix/whatmedia';
export const CONTACT_EMAIL = 'contact@nealix.org';

export const routes = {
  home: { fr: '/', en: '/en/' },
  features: { fr: '/fonctionnalites/', en: '/en/features/' },
  howItWorks: { fr: '/comment-ca-marche/', en: '/en/how-it-works/' },
  measurements: { fr: '/mesures/', en: '/en/measurements/' },
  statistics: { fr: '/statistiques/', en: '/en/statistics/' },
  tutorial: { fr: '/tutoriel/', en: '/en/tutorial/' },
  guides: { fr: '/guides/', en: '/en/guides/' },
  faq: { fr: '/faq/', en: '/en/faq/' },
  about: { fr: '/a-propos/', en: '/en/about/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
  legal: { fr: '/mentions/', en: '/en/legal/' },
  terms: { fr: '/conditions/', en: '/en/terms/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
export type Alternates = Record<Lang, string> & Partial<Record<'pt' | 'es', string>>;

export const absolute = (path: string) => new URL(path, SITE_URL).href;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    menuOpen: 'Ouvrir le menu',
    openApp: 'Ouvrir l’app',
    switchTo: 'Langue',
    newTab: '(nouvel onglet)',
    breadcrumbHome: 'Accueil',
    nav: {
      features: 'Fonctionnalités',
      howItWorks: 'Comment ça marche',
      tutorial: 'Tutoriel',
      guides: 'Guides',
      faq: 'FAQ',
      about: 'À propos',
      contact: 'Contact',
    },
    footer: {
      tagline:
        'Outil gratuit et open source qui prépare tes vidéos et photos pour les statuts WhatsApp, directement sur ton téléphone.',
      product: 'Produit',
      project: 'Projet',
      legalCol: 'Informations légales',
      measurements: 'Mesures',
      statistics: 'Statistiques',
      privacy: 'Confidentialité',
      legal: 'Mentions légales',
      terms: 'Conditions d’utilisation',
      source: 'Code source',
      disclaimer:
        'WhatMedia est un projet indépendant. Il n’est ni affilié, ni sponsorisé, ni validé par WhatsApp LLC ou Meta Platforms, Inc. WhatsApp est une marque de Meta Platforms, Inc.',
      credit: 'Un projet Nealix, conçu par Roger Gnanih. Licence MIT.',
      otherPages: '',
    },
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    menuOpen: 'Open menu',
    openApp: 'Open the app',
    switchTo: 'Language',
    newTab: '(new tab)',
    breadcrumbHome: 'Home',
    nav: {
      features: 'Features',
      howItWorks: 'How it works',
      tutorial: 'Tutorial',
      guides: 'Guides',
      faq: 'FAQ',
      about: 'About',
      contact: 'Contact',
    },
    footer: {
      tagline:
        'Free, open source tool that prepares your videos and photos for WhatsApp status, right on your phone.',
      product: 'Product',
      project: 'Project',
      legalCol: 'Legal',
      measurements: 'Measurements',
      statistics: 'Statistics',
      privacy: 'Privacy',
      legal: 'Legal notice',
      terms: 'Terms of use',
      source: 'Source code',
      disclaimer:
        'WhatMedia is an independent project. It is not affiliated with, sponsored or endorsed by WhatsApp LLC or Meta Platforms, Inc. WhatsApp is a trademark of Meta Platforms, Inc.',
      credit: 'A Nealix project, built by Roger Gnanih. MIT License.',
      otherPages: '',
    },
  },
  pt: {
    skip: 'Ir para o conteúdo',
    navLabel: 'Navegação principal',
    menuOpen: 'Abrir o menu',
    openApp: 'Abrir o app',
    switchTo: 'Idioma',
    newTab: '(nova aba)',
    breadcrumbHome: 'Início',
    nav: {
      features: 'Recursos',
      howItWorks: 'Como funciona',
      tutorial: 'Tutorial',
      guides: 'Guias',
      faq: 'Perguntas',
      about: 'Sobre',
      contact: 'Contato',
    },
    footer: {
      tagline:
        'Ferramenta gratuita e de código aberto que prepara seus vídeos e fotos para o status do WhatsApp, direto no seu celular.',
      product: 'Produto',
      project: 'Projeto',
      legalCol: 'Informações legais',
      measurements: 'Medições',
      statistics: 'Estatísticas',
      privacy: 'Privacidade',
      legal: 'Aviso legal',
      terms: 'Termos de uso',
      source: 'Código-fonte',
      disclaimer:
        'WhatMedia é um projeto independente. Não é afiliado, patrocinado nem aprovado pelo WhatsApp LLC ou pela Meta Platforms, Inc. WhatsApp é uma marca da Meta Platforms, Inc.',
      credit: 'Um projeto Nealix, criado por Roger Gnanih. Licença MIT.',
      otherPages: 'As outras páginas do site estão em inglês. O app está em português.',
    },
  },
  es: {
    skip: 'Ir al contenido',
    navLabel: 'Navegación principal',
    menuOpen: 'Abrir el menú',
    openApp: 'Abrir la app',
    switchTo: 'Idioma',
    newTab: '(nueva pestaña)',
    breadcrumbHome: 'Inicio',
    nav: {
      features: 'Funciones',
      howItWorks: 'Cómo funciona',
      tutorial: 'Tutorial',
      guides: 'Guías',
      faq: 'Preguntas',
      about: 'Acerca de',
      contact: 'Contacto',
    },
    footer: {
      tagline:
        'Herramienta gratuita y de código abierto que prepara tus vídeos y fotos para los estados de WhatsApp, directamente en tu teléfono.',
      product: 'Producto',
      project: 'Proyecto',
      legalCol: 'Información legal',
      measurements: 'Mediciones',
      statistics: 'Estadísticas',
      privacy: 'Privacidad',
      legal: 'Aviso legal',
      terms: 'Condiciones de uso',
      source: 'Código fuente',
      disclaimer:
        'WhatMedia es un proyecto independiente. No está afiliado, patrocinado ni aprobado por WhatsApp LLC ni Meta Platforms, Inc. WhatsApp es una marca de Meta Platforms, Inc.',
      credit: 'Un proyecto de Nealix, creado por Roger Gnanih. Licencia MIT.',
      otherPages: 'Las demás páginas del sitio están en inglés. La app está en español.',
    },
  },
} as const;
