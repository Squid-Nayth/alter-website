export type PageId =
  | 'home'
  | 'produit'
  | 'aide'
  | 'enterprise'
  | 'tarifs'
  | 'ressources-nouveautes'
  | 'ressources-temoignages'
  | 'ressources-webinars'
  | 'ressources-modeles'
  | 'ressources-academy'
  | 'ressources-blog'
  | 'ressources-pme'
  | 'ressources-startup'
  | 'ressources-devs'
  | 'legal';

export interface SubPageContent {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  highlights: { title: string; description: string }[];
}

export const RESSOURCES_DROPDOWN = {
  audience: [
    { label: 'Enterprise', page: 'enterprise' as PageId },
    { label: 'Petites entreprises', page: 'ressources-pme' as PageId },
    { label: 'Start-up', page: 'ressources-startup' as PageId },
    { label: 'Développeur·euses', page: 'ressources-devs' as PageId },
  ],
  discover: [
    { label: 'Nouveautés', page: 'ressources-nouveautes' as PageId },
    { label: 'Témoignages de nos clients', page: 'ressources-temoignages' as PageId },
    { label: 'Webinars', page: 'ressources-webinars' as PageId },
    { label: 'Modèles', page: 'ressources-modeles' as PageId },
    { label: 'Consultants', page: 'aide' as PageId },
    { label: 'Blog', page: 'ressources-blog' as PageId },
  ],
  learn: [
    { label: 'Academy', page: 'ressources-academy' as PageId },
    { label: 'Présentations de produit', page: 'produit' as PageId },
    { label: 'Centre d’aide', page: 'aide' as PageId },
  ],
};

export const FOOTER_COLUMNS: {
  title: string;
  links: { label: string; page: PageId }[];
}[] = [
  {
    title: 'Produit',
    links: [
      { label: 'Fonctionnalités', page: 'produit' },
      { label: 'Nouveautés', page: 'ressources-nouveautes' },
      { label: 'IA d’ALTER', page: 'produit' },
      { label: 'Tarifs', page: 'tarifs' },
      { label: 'Demander une démo', page: 'home' },
      { label: 'Télécharger', page: 'produit' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Témoignages de nos clients', page: 'ressources-temoignages' },
      { label: 'Connexions', page: 'produit' },
      { label: 'Marketplace', page: 'produit' },
      { label: 'Centre d’aide', page: 'aide' },
      { label: 'Academy', page: 'ressources-academy' },
      { label: 'Communauté', page: 'ressources-blog' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos d’ALTER', page: 'enterprise' },
      { label: 'Carrières', page: 'enterprise' },
      { label: 'Sécurité', page: 'enterprise' },
      { label: 'État', page: 'aide' },
      { label: 'Conditions d’utilisation et confidentialité', page: 'legal' },
      { label: 'Vos droits en matière de confidentialité', page: 'legal' },
    ],
  },
  {
    title: 'ALTER pour',
    links: [
      { label: 'Enterprise', page: 'enterprise' },
      { label: 'Petites entreprises', page: 'ressources-pme' },
      { label: 'Start-up', page: 'ressources-startup' },
      { label: 'Développeur·euses', page: 'ressources-devs' },
    ],
  },
];

export const SUB_PAGES: Record<Exclude<PageId, 'home' | 'tarifs'>, SubPageContent> = {
  produit: {
    eyebrow: 'PRODUIT',
    title: 'Une suite ERP complète,',
    accent: 'pensée comme un OS.',
    subtitle:
      'ALTER réunit 17 applications métiers natives — CRM, Devis, Facturation, Stocks, Achats, Projets, RH et Support — sur une base de données unique et temps réel.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: '17 modules activables à la carte',
        description:
          'Activez uniquement les briques dont votre équipe a besoin aujourd’hui et ajoutez les autres en un clic depuis l’App Store interne.',
      },
      {
        title: 'Zéro ressaisie entre services',
        description:
          'Un devis signé génère la commande, la facture, les écritures de trésorerie et la réservation de stock sans aucun export CSV.',
      },
      {
        title: 'Assistant IA contextuel',
        description:
          'Interrogez vos factures, vos stocks ou vos tickets clients en langage naturel, dans le respect strict des droits RBAC.',
      },
    ],
  },
  aide: {
    eyebrow: 'CENTRE D’AIDE',
    title: 'Accompagnement &',
    accent: 'support continu.',
    subtitle:
      'Retrouvez nos guides de prise en main, l’import de vos données existantes et l’accès direct à nos équipes techniques.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Onboarding en moins de 24h',
        description:
          'Importez vos clients, votre catalogue produits et vos collaborateurs avec l’aide d’un spécialiste dédié.',
      },
      {
        title: 'Documentation par module',
        description:
          'Guides pas-à-pas pour configurer vos pipelines CRM, modèles de devis, dépôts de stock et règles de facturation.',
      },
      {
        title: 'Support réactif & SLA',
        description:
          'Assistance directe depuis votre bureau ALTER avec suivi des tickets et historique complet.',
      },
    ],
  },
  enterprise: {
    eyebrow: 'ENTERPRISE',
    title: 'Conçu pour les groupes',
    accent: 'et multi-filiales.',
    subtitle:
      'Déployez ALTER sur plusieurs entités juridiques avec isolation multi-tenant native, permissions granulaires RBAC et hébergement dédié.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Isolation Multi-Tenant stricte',
        description:
          'Chaque filiale dispose de son propre workspace cloisonné tout en permettant une consolidation pour la direction.',
      },
      {
        title: 'SSO / SAML & RBAC avancé',
        description:
          'Contrôlez précisément qui peut lire, modifier ou valider chaque devis, facture, mouvement de stock ou fiche RH.',
      },
      {
        title: 'API & reprise de données SI',
        description:
          'Connectez ALTER à votre comptabilité ou à vos outils existants grâce à notre API REST documentée.',
      },
    ],
  },
  'ressources-nouveautes': {
    eyebrow: 'NOUVEAUTÉS',
    title: 'Les dernières avancées',
    accent: 'd’ALTER.',
    subtitle:
      'Découvrez les améliorations récentes de la suite : automatisations CRM → Facture, alertes de réassort multi-dépôts et Assistant IA.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Assistant IA multi-modules',
        description: 'Synthèse instantanée des factures en retard et des seuils de stock critiques.',
      },
      {
        title: 'App Store interne',
        description: 'Activation et masquage des 17 modules en temps réel par workspace.',
      },
      {
        title: 'Vue trésorerie glissante',
        description: 'Suivi en direct des encaissements, achats fournisseurs et marges.',
      },
    ],
  },
  'ressources-temoignages': {
    eyebrow: 'TÉMOIGNAGES',
    title: 'Ils pilotent leur activité',
    accent: 'avec ALTER.',
    subtitle:
      'PME, studios et groupes multi-sites utilisent ALTER pour remplacer leurs tableurs et outils dispersés.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'EVA Studio — 28 collaborateurs',
        description: '« Nous sommes passés de 5 logiciels à un seul bureau. Nos devis deviennent des factures en un clic. »',
      },
      {
        title: 'Atelier Lyon — Distribution B2B',
        description: '« La visibilité sur nos 3 dépôts nous a évité des ruptures dès le premier mois. »',
      },
      {
        title: 'Groupe North — 3 filiales',
        description: '« Chaque entité garde son espace isolé et la direction consolide tout en temps réel. »',
      },
    ],
  },
  'ressources-webinars': {
    eyebrow: 'WEBINARS',
    title: 'Sessions live &',
    accent: 'démonstrations.',
    subtitle:
      'Participez à nos présentations hebdomadaires de 25 minutes pour voir ALTER en conditions réelles.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Du prospect à la facture en 3 minutes',
        description: 'Tous les mardis à 11h · Démonstration CRM, devis et trésorerie.',
      },
      {
        title: 'Piloter ses stocks multi-dépôts',
        description: 'Tous les jeudis à 14h · Achats fournisseurs, seuils et réassorts.',
      },
      {
        title: 'Architecture Multi-Tenant pour groupes',
        description: 'Sur demande · Isolation, RBAC et déploiement dédié.',
      },
    ],
  },
  'ressources-modeles': {
    eyebrow: 'MODÈLES',
    title: 'Démarrez avec nos',
    accent: 'modèles prêts.',
    subtitle:
      'Pipelines commerciaux, grilles de devis, workflows de tickets et tableaux de suivi prêts à l’emploi.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Pipeline B2B Services',
        description: 'Étapes de qualification, devis type et relances automatisées.',
      },
      {
        title: 'Gestion Négoce & Entrepôt',
        description: 'Catalogue références, seuils d’alerte et bons de commande fournisseurs.',
      },
      {
        title: 'Support Client & SLA',
        description: 'Files de tickets priorisées reliées aux fiches clients.',
      },
    ],
  },
  'ressources-academy': {
    eyebrow: 'ALTER ACADEMY',
    title: 'Formez vos équipes',
    accent: 'en toute autonomie.',
    subtitle:
      'Parcours courts par métier pour maîtriser ALTER en moins d’une heure : commerce, finance, logistique et support.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Parcours Commercial',
        description: 'Gérer ses prospects, créer un devis et suivre son taux de signature.',
      },
      {
        title: 'Parcours Finance & Achats',
        description: 'Émettre ses factures, suivre les échéances et contrôler les achats.',
      },
      {
        title: 'Parcours Administrateur',
        description: 'Configurer les rôles RBAC, activer des modules et gérer les workspaces.',
      },
    ],
  },
  'ressources-blog': {
    eyebrow: 'BLOG & COMMUNAUTÉ',
    title: 'Notes produit &',
    accent: 'retours d’expérience.',
    subtitle:
      'Articles pratiques sur la gestion d’entreprise, la centralisation des données et la productivité des équipes.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Pourquoi abandonner les exports CSV entre CRM et facturation',
        description: 'Comment une base unique réduit les erreurs et accélère l’encaissement.',
      },
      {
        title: 'Choisir un ERP modulaire plutôt qu’un logiciel figé',
        description: 'Activer uniquement ce dont votre équipe se sert vraiment.',
      },
      {
        title: 'Sécurité multi-tenant et droits RBAC expliqués simplement',
        description: 'Donner de l’autonomie sans exposer les données sensibles.',
      },
    ],
  },
  'ressources-pme': {
    eyebrow: 'PETITES ENTREPRISES',
    title: 'L’ERP léger pour',
    accent: 'les PME agiles.',
    subtitle:
      'Structurez vos ventes, votre facturation et vos équipes sans la lourdeur des ERP traditionnels.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Prise en main immédiate',
        description: 'Interface claire inspirée d’un bureau moderne, sans formation longue.',
      },
      {
        title: 'Budget maîtrisé',
        description: 'Commencez avec les modules essentiels et évoluez à votre rythme.',
      },
      {
        title: 'Tout au même endroit',
        description: 'Clients, devis, factures, congés et support dans un seul outil.',
      },
    ],
  },
  'ressources-startup': {
    eyebrow: 'START-UP',
    title: 'Passez à l’échelle',
    accent: 'sans changer d’outil.',
    subtitle:
      'Démarrez vite avec le CRM et la facturation, puis activez projets, RH et pilotage KPI au fil de votre croissance.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Déploiement en quelques minutes',
        description: 'Workspace prêt immédiatement pour vos premiers clients.',
      },
      {
        title: 'KPI en temps réel',
        description: 'Suivez votre pipeline, votre MRR et vos marges sans tableur.',
      },
      {
        title: 'Évolutivité native',
        description: '17 modules disponibles dès que votre organisation se structure.',
      },
    ],
  },
  'ressources-devs': {
    eyebrow: 'DÉVELOPPEUR·EUSES',
    title: 'API ouverte &',
    accent: 'architecture claire.',
    subtitle:
      'Connectez ALTER à vos services internes, webhooks et outils métier grâce à une API REST typée et isolée par tenant.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'API REST & Webhooks',
        description: 'Synchronisez commandes, factures et clients avec vos applications existantes.',
      },
      {
        title: 'Contexte Tenant explicite',
        description: 'Isolation garantie par en-tête workspace et jetons d’accès dédiés.',
      },
      {
        title: 'Documentation & Sandbox',
        description: 'Environnement de test dédié pour valider vos intégrations.',
      },
    ],
  },
  legal: {
    eyebrow: 'CONFIDENTIALITÉ & SÉCURITÉ',
    title: 'Vos données restent',
    accent: 'votre propriété.',
    subtitle:
      'ALTER applique une isolation stricte par workspace, un chiffrement en transit et au repos, et aucun entraînement IA sur vos données.',
    ctaPrimary: 'Essayer ALTER gratuitement',
    ctaSecondary: 'Demander une démo',
    highlights: [
      {
        title: 'Conformité RGPD',
        description: 'Maîtrise complète de vos exports, suppressions et durées de conservation.',
      },
      {
        title: 'Cloisonnement multi-tenant',
        description: 'Séparation logique stricte entre chaque organisation.',
      },
      {
        title: 'Transparence contractuelle',
        description: 'Conditions d’utilisation claires et réversibilité garantie.',
      },
    ],
  },
};
