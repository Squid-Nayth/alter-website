import { ALTER_ASSETS } from '../assets/assetRegistry';

export type ModuleCategory = 'all' | 'commerce' | 'finance' | 'operations' | 'support';

export interface AlterModuleDetail {
  id: string;
  name: string;
  category: Exclude<ModuleCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  capabilities: string[];
  connectedTo: string[];
  icon: string;
}

export const MODULE_CATEGORIES: { id: ModuleCategory; label: string }[] = [
  { id: 'all', label: 'Tous (17)' },
  { id: 'commerce', label: 'Commerce & CRM' },
  { id: 'finance', label: 'Finance & Stock' },
  { id: 'operations', label: 'Opérations & RH' },
  { id: 'support', label: 'Support & Socle' },
];

export const ALTER_MODULES: AlterModuleDetail[] = [
  {
    id: 'crm',
    name: 'CRM & Prospects',
    category: 'commerce',
    categoryLabel: 'Commerce',
    tagline: 'Suivez chaque opportunité jusqu’à la signature.',
    description:
      'Centralisez vos fiches entreprises, contacts décisionnaires et historiques d’échanges sans tableur parallèle.',
    capabilities: [
      'Pipeline visuel par étapes personnalisables',
      'Relances automatiques et scoring de dossiers',
      'Conversion directe d’un prospect en client actif',
    ],
    connectedTo: ['Ventes & Devis', 'Facturation', 'HelpDesk'],
    icon: ALTER_ASSETS.icons.contact,
  },
  {
    id: 'sales',
    name: 'Ventes & Devis',
    category: 'commerce',
    categoryLabel: 'Commerce',
    tagline: 'Éditez des devis clairs et transformez-les en un clic.',
    description:
      'Générez vos propositions commerciales avec catalogue prix intégré et suivi des marges avant validation.',
    capabilities: [
      'Devis multi-lignes avec remises et TVA',
      'Transformation directe en commande ou facture',
      'Suivi du taux d’acceptation par commercial',
    ],
    connectedTo: ['CRM & Prospects', 'Catalogue', 'Facturation'],
    icon: ALTER_ASSETS.icons.graphReport,
  },
  {
    id: 'catalog',
    name: 'Catalogue Produits',
    category: 'commerce',
    categoryLabel: 'Commerce',
    tagline: 'Une base unique pour vos articles et services.',
    description:
      'Maintenez vos références, tarifs par segment et déclinaisons dans un référentiel partagé par toute l’entreprise.',
    capabilities: [
      'Grilles tarifaires B2B et remises volume',
      'Suivi des coûts d’achat et marge unitaire',
      'Synchronisation directe avec les devis et stocks',
    ],
    connectedTo: ['Ventes & Devis', 'Stocks & Dépôts', 'Achats'],
    icon: ALTER_ASSETS.icons.frame,
  },
  {
    id: 'campaigns',
    name: 'Campagnes & E-mailing',
    category: 'commerce',
    categoryLabel: 'Commerce',
    tagline: 'Activez votre base client au bon moment.',
    description:
      'Segmentez vos contacts depuis le CRM pour envoyer des séquences ciblées sans exporter vos listes.',
    capabilities: [
      'Segmentation dynamique sur critères CRM',
      'Suivi des ouvertures et clics par compte',
      'Création de tâches commerciales automatiques',
    ],
    connectedTo: ['CRM & Prospects', 'Pilotage KPI'],
    icon: ALTER_ASSETS.icons.email,
  },
  {
    id: 'finance',
    name: 'Finance & Trésorerie',
    category: 'finance',
    categoryLabel: 'Finance',
    tagline: 'Pilotez votre cash-flow et vos marges en temps réel.',
    description:
      'Visualisez encaissements, décaissements, prévisions de trésorerie et résultats analytiques sans attendre la clôture.',
    capabilities: [
      'Tableau de trésorerie et prévisionnel glissant',
      'Suivi des écritures et journaux par entité',
      'Rapprochement automatique avec la facturation',
    ],
    connectedTo: ['Facturation', 'Achats', 'Pilotage KPI'],
    icon: ALTER_ASSETS.icons.wallet,
  },
  {
    id: 'billing',
    name: 'Facturation & Paiements',
    category: 'finance',
    categoryLabel: 'Finance',
    tagline: 'Facturez dès la livraison et accélérez les règlements.',
    description:
      'Émettez factures, acomptes, avoirs et relances d’échéances avec numérotation conforme.',
    capabilities: [
      'Facturation récurrente et abonnements',
      'Suivi des retards et relances programmées',
      'Export comptable prêt pour votre cabinet',
    ],
    connectedTo: ['Ventes & Devis', 'Finance & Trésorerie', 'CRM'],
    icon: ALTER_ASSETS.icons.cheque,
  },
  {
    id: 'purchasing',
    name: 'Achats & Fournisseurs',
    category: 'finance',
    categoryLabel: 'Finance',
    tagline: 'Maîtrisez vos commandes fournisseurs et réceptions.',
    description:
      'Centralisez demandes d’achat, bons de commande et contrôle des factures fournisseurs avant paiement.',
    capabilities: [
      'Comparatif tarifs et délais fournisseurs',
      'Réception partielle ou totale en entrepôt',
      'Contrôle à 3 niveaux commande / réception / facture',
    ],
    connectedTo: ['Stocks & Dépôts', 'Finance & Trésorerie'],
    icon: ALTER_ASSETS.icons.submitDocument,
  },
  {
    id: 'inventory',
    name: 'Stocks & Dépôts',
    category: 'finance',
    categoryLabel: 'Finance',
    tagline: 'Connaissez vos quantités exactes à la seconde.',
    description:
      'Pilotez plusieurs entrepôts, suivez les mouvements et déclenchez des alertes avant la rupture.',
    capabilities: [
      'Inventaire multi-dépôts et transferts internes',
      'Débit automatique dès validation commande',
      'Seuils critiques et suggestions de réassort',
    ],
    connectedTo: ['Catalogue', 'Achats', 'Ventes & Devis'],
    icon: ALTER_ASSETS.icons.shoppingBasket,
  },
  {
    id: 'projects',
    name: 'Projets & Livrables',
    category: 'operations',
    categoryLabel: 'Opérations',
    tagline: 'Reliez chaque projet client à son budget et ses délais.',
    description:
      'Organisez vos jalons, assignez les tâches et suivez la rentabilité réelle face au temps passé.',
    capabilities: [
      'Vues liste, jalons et charge par équipe',
      'Saisie des temps imputés directement au client',
      'Déclenchement de facturation au jalon atteint',
    ],
    connectedTo: ['Facturation', 'Équipes & RH', 'CRM'],
    icon: ALTER_ASSETS.icons.layers,
  },
  {
    id: 'hr',
    name: 'Équipes & RH',
    category: 'operations',
    categoryLabel: 'Opérations',
    tagline: 'Dossiers collaborateurs, congés et habilitations réunis.',
    description:
      'Simplifiez le suivi administratif de vos équipes : arrivées, absences, notes internes et rôles d’accès.',
    capabilities: [
      'Organigramme et fiches collaborateurs',
      'Demandes et validation des congés en ligne',
      'Liaison directe avec les permissions RBAC',
    ],
    connectedTo: ['Projets & Livrables', 'Agenda', 'Administration'],
    icon: ALTER_ASSETS.icons.profiles,
  },
  {
    id: 'calendar',
    name: 'Agenda & Planification',
    category: 'operations',
    categoryLabel: 'Opérations',
    tagline: 'Coordonnez rendez-vous clients et interventions terrain.',
    description:
      'Un planning partagé relié aux dossiers clients, tâches projets et disponibilités des collaborateurs.',
    capabilities: [
      'Vue journalière, semaine et ressources',
      'Rappels automatiques liés aux opportunités',
      'Historique des rendez-vous sur la fiche client',
    ],
    connectedTo: ['CRM', 'Projets', 'Équipes & RH'],
    icon: ALTER_ASSETS.icons.calendar,
  },
  {
    id: 'fleet',
    name: 'Parc & Équipements',
    category: 'operations',
    categoryLabel: 'Opérations',
    tagline: 'Affectez véhicules, matériel et maintenances préventives.',
    description:
      'Gardez la trace de chaque actif confié à vos équipes, avec échéances de révision et coûts associés.',
    capabilities: [
      'Affectation nominative ou par chantier',
      'Alertes d’entretien et contrôles techniques',
      'Suivi des coûts d’exploitation par équipement',
    ],
    connectedTo: ['Équipes & RH', 'Finance'],
    icon: ALTER_ASSETS.icons.pin,
  },
  {
    id: 'helpdesk',
    name: 'HelpDesk & Tickets',
    category: 'support',
    categoryLabel: 'Support',
    tagline: 'Résolvez les demandes clients avec tout le contexte.',
    description:
      'Chaque ticket affiche immédiatement les contrats, factures et commandes récentes du client concerné.',
    capabilities: [
      'Priorisation et affectation par file d’attente',
      'Suivi des SLA et temps de première réponse',
      'Base de réponses réutilisables par l’équipe',
    ],
    connectedTo: ['CRM & Prospects', 'Messagerie', 'Assistant IA'],
    icon: ALTER_ASSETS.icons.contactUs,
  },
  {
    id: 'messaging',
    name: 'Messagerie Interne',
    category: 'support',
    categoryLabel: 'Support',
    tagline: 'Discutez au sein même de chaque dossier métier.',
    description:
      'Évitez les fils dispersés : commentez un devis, une facture ou un ticket directement sur l’objet concerné.',
    capabilities: [
      'Fils contextualisés par module et client',
      'Mentions d’équipe et notifications ciblées',
      'Recherche instantanée dans les échanges',
    ],
    connectedTo: ['HelpDesk', 'Projets', 'CRM'],
    icon: ALTER_ASSETS.icons.messages,
  },
  {
    id: 'analytics',
    name: 'Pilotage & KPI',
    category: 'support',
    categoryLabel: 'Support',
    tagline: 'Des indicateurs consolidés sans exporter un seul CSV.',
    description:
      'Croisez performance commerciale, trésorerie et charge opérationnelle dans des tableaux de direction lisibles.',
    capabilities: [
      'Indicateurs croisés ventes, marge et support',
      'Comparatifs mensuels et trimestriels instantanés',
      'Vues filtrées par filiale ou workspace',
    ],
    connectedTo: ['CRM', 'Finance', 'HelpDesk'],
    icon: ALTER_ASSETS.icons.idVerified,
  },
  {
    id: 'assistant',
    name: 'Assistant IA ALTER',
    category: 'support',
    categoryLabel: 'Support',
    tagline: 'Interrogez votre entreprise en langage naturel.',
    description:
      'Synthétisez vos dossiers, détectez les factures en retard et préparez vos actions tout en respectant vos droits.',
    capabilities: [
      'Lecture contextuelle bornée aux permissions RBAC',
      'Synthèse de comptes clients et tickets ouverts',
      'Préparation de brouillons avant validation humaine',
    ],
    connectedTo: ['CRM', 'Finance', 'HelpDesk'],
    icon: ALTER_ASSETS.icons.brainstorm,
  },
  {
    id: 'store',
    name: 'App Store & Socle',
    category: 'support',
    categoryLabel: 'Support',
    tagline: 'Activez ou masquez vos briques à tout moment.',
    description:
      'Configurez chaque workspace sur mesure : vos utilisateurs ne voient que les applications utiles à leur métier.',
    capabilities: [
      'Activation instantanée de nouveaux modules',
      'Gestion multi-tenant et rôles granulaires',
      'Paramétrage centralisé de la charte et sécurité',
    ],
    connectedTo: ['Tous les modules ALTER'],
    icon: ALTER_ASSETS.icons.apps,
  },
];

export const HERO_STATS = [
  {
    value: '17',
    label: 'Applications métiers prêtes à l’emploi',
    icon: ALTER_ASSETS.icons.apps,
    theme: 'apps',
  },
  {
    value: '1',
    label: 'Un seul bureau pour toute l’entreprise',
    icon: ALTER_ASSETS.icons.home,
    theme: 'ventes',
  },
  {
    value: '100 %',
    label: 'Données partagées et toujours à jour',
    icon: ALTER_ASSETS.icons.centralizedNetwork,
    theme: 'finance',
  },
  {
    value: '0',
    label: 'Double saisie entre vos outils',
    icon: ALTER_ASSETS.icons.idVerified,
    theme: 'ia',
  },
];

export interface PlatformPillar {
  id: 'tenant' | 'rbac' | 'ai';
  title: string;
  subtitle: string;
  bullets: string[];
}

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    id: 'tenant',
    title: 'Isolation Multi-Tenant native',
    subtitle: 'Une seule instance pour piloter plusieurs entités, marques ou filiales sans aucun mélange de données.',
    bullets: [
      'En-tête et contexte workspace isolés à chaque requête',
      'Modules activables indépendamment par organisation',
      'Passage instantané d’un espace à l’autre pour la direction',
    ],
  },
  {
    id: 'rbac',
    title: 'Permissions RBAC granulaires',
    subtitle: 'Chaque collaborateur accède exactement aux modules et actions prévus pour son rôle.',
    bullets: [
      'Droits par module, par ressource et par action (lecture / validation)',
      'Séparation claire entre équipes commerciales, finance et support',
      'Traçabilité complète des validations critiques',
    ],
  },
  {
    id: 'ai',
    title: 'Assistant IA souverain & contextuel',
    subtitle: 'Un copilote discret qui répond uniquement à partir des données que vous êtes autorisé à consulter.',
    bullets: [
      'Zéro entraînement externe sur les données de votre entreprise',
      'Synthèses multi-modules (CRM + Factures + Tickets) en quelques secondes',
      'Actions proposées mais toujours soumises à validation humaine',
    ],
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: string;
  priceAnnual: string;
  tagline: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: '29 €',
    priceAnnual: '24 €',
    tagline: 'Pour structurer votre cœur commercial et facturation.',
    ctaLabel: 'Demander une démo',
    features: [
      '1 workspace isolé',
      'Jusqu’à 5 modules métiers actifs',
      'CRM, Devis & Facturation inclus',
      'Assistant IA & support standard',
    ],
  },
  {
    id: 'growth',
    name: 'Business',
    priceMonthly: '59 €',
    priceAnnual: '49 €',
    tagline: 'La suite complète pour synchroniser toutes vos équipes.',
    featured: true,
    ctaLabel: 'Réserver une démo',
    features: [
      'Multi-workspaces illimités',
      'Accès libre aux 17 modules ALTER',
      'Permissions RBAC granulaires',
      'Automatisations CRM → Facture → Stock',
      'Support prioritaire & onboarding guidé',
    ],
  },
  {
    id: 'enterprise',
    name: 'Sur-mesure',
    priceMonthly: 'Devis',
    priceAnnual: 'Devis',
    tagline: 'Architecture dédiée et intégrations SI personnalisées.',
    ctaLabel: 'Parler à un expert',
    features: [
      'Hébergement dédié ou cloud privé',
      'SSO / SAML & audit de sécurité avancé',
      'Connecteurs API & reprise de données complète',
      'SLA contractuel et interlocuteur dédié',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'En quoi ALTER est différent d’un empilement CRM + facturation + outil de tickets ?',
    answer:
      'Dans un empilement classique, vous maintenez plusieurs comptes, des exports CSV ou des connecteurs fragiles. Dans ALTER, tous les modules partagent la même fiche client, le même catalogue et les mêmes droits : un devis validé met à jour la facturation, le stock et le suivi support en direct.',
  },
  {
    question: 'Faut-il activer et payer les 17 applications dès le premier jour ?',
    answer:
      'Non. Votre bureau démarre épuré avec uniquement les modules dont votre équipe a besoin aujourd’hui. Vous activez ensuite les autres briques en un clic depuis l’App Store ALTER au fur et à mesure de votre croissance.',
  },
  {
    question: 'Comment sont isolées les données entre plusieurs filiales ou clients ?',
    answer:
      'ALTER est conçu nativement en architecture multi-tenant : chaque organisation possède son propre workspace cloisonné avec ses utilisateurs, ses permissions et ses modules activés, sans croisement possible.',
  },
  {
    question: 'Comment l’Assistant IA respecte-t-il la confidentialité ?',
    answer:
      'L’assistant s’appuie strictement sur le contexte et les permissions RBAC de l’utilisateur connecté. Aucune donnée de votre entreprise n’est utilisée pour entraîner des modèles publics.',
  },
  {
    question: 'Peut-on importer nos clients et produits existants ?',
    answer:
      'Oui. Lors de votre mise en place, nous importons vos fichiers clients, catalogues et historiques essentiels pour que votre équipe puisse travailler dès la première semaine.',
  },
  {
    question: 'Que se passe-t-il pendant une demande de démo ?',
    answer:
      'Nous configurons un workspace de démonstration adapté à votre secteur et à vos modules prioritaires, puis nous réalisons un tour complet de 20 minutes avec réponses à vos contraintes techniques.',
  },
];
