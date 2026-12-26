import type { Translations } from '@/i18n/en';

/** Names of iOS settings follow Apple's French support pages. */
export const fr: Translations = {
  appName: 'Battspan',
  tagline: 'Ne vous fiez pas qu’au pourcentage. Testez la batterie.',
  tabs: {
    dashboard: 'Accueil',
    monitoring: 'Suivi',
    tests: 'Tests',
    reports: 'Rapports',
    settings: 'Réglages',
  },
  common: {
    missing: 'Absent',
    notBuilt: 'Pas encore disponible dans cette version.',
    back: 'Retour',
  },
  dashboard: {
    status: 'Données insuffisantes',
    title: 'Pas encore de diagnostic',
    body: 'Cette première version ne peut pas encore analyser une batterie. Le guide d’achat est déjà utilisable.',
    estimated: 'État estimé',
    reported: 'État affiché par l’iPhone',
    cycles: 'Nombre de cycles',
    needsFile: 'Nécessite un fichier d’analyse',
    fromSettings: 'Visible dans les Réglages de l’iPhone',
  },
  buyerCard: {
    title: 'Vous achetez un iPhone d’occasion ?',
    body: 'Ne vous fiez ni à la parole du vendeur ni au pourcentage de la batterie. Ce pourcentage peut être gonflé.',
    button: 'Voir les vérifications',
  },
  monitoring: {
    title: 'Rien d’enregistré',
    body: 'L’app notera le niveau de la batterie quand iOS le permet. Il y aura toujours des trous, et l’app les montrera.',
  },
  tests: {
    intro: 'Chaque test videra la batterie d’une façon connue et notera ce qui se passe.',
    items: [
      { name: 'Usage mixte', detail: 'Le meilleur premier test' },
      { name: 'Lecture vidéo', detail: 'Décharge sous une charge régulière' },
      { name: 'Navigation web', detail: 'Décharge pendant le chargement de pages' },
      { name: 'Graphismes et processeur', detail: 'Charge lourde, l’iPhone chauffe' },
      { name: 'Repos', detail: 'Décharge écran allumé, sans activité' },
      { name: 'Recharge', detail: 'Nécessite un chargeur' },
    ],
  },
  reports: {
    title: 'Aucun rapport',
    body: 'Un rapport réunira vos données avec un statut, un niveau de confiance et ses limites.',
  },
  settings: {
    language: 'Langue',
    help: 'Aide',
    buyerGuide: 'Acheter un iPhone d’occasion',
    privacyAndAbout: 'Confidentialité et informations',
    privacy: 'Confidentialité',
    disclaimer: 'Avertissement',
    about: 'À propos',
  },
  language: { title: 'Langue', system: 'Comme l’iPhone', en: 'English', fr: 'Français' },
  buyer: {
    title: 'Acheter un iPhone d’occasion',
    intro: 'Vérifiez le téléphone vous-même, avant de payer.',
    rulesTitle: 'Deux règles',
    rules: [
      {
        title: 'Ne vous fiez jamais à la seule parole du vendeur',
        body: 'Même un vendeur honnête peut ignorer l’histoire du téléphone. Demandez à voir chaque vérification sur l’appareil.',
      },
      {
        title: 'Ne vous fiez jamais au seul pourcentage de la batterie',
        body: 'Des outils de réparation en vente peuvent modifier l’état de la batterie et le nombre de cycles, et même revenir à 100 %.',
      },
    ],
    checksTitle: 'À vérifier, dans cet ordre',
    checksHint: 'Touchez une ligne quand c’est fait.',
    checks: [
      {
        title: 'Regardez l’historique des pièces',
        where: 'Réglages > Général > Informations',
        body: 'Cherchez « Historique des pièces et des réparations ». « Pièce inconnue » pour la batterie signifie qu’elle n’est pas d’origine ou ne fonctionne pas comme prévu. « Pièce réutilisée » signifie qu’elle vient d’un autre iPhone. L’absence d’historique ne prouve pas que rien n’a été remplacé.',
      },
      {
        title: 'Ouvrez l’écran de la batterie',
        where: 'Réglages > Batterie > État de santé de la batterie',
        body: 'Lisez les messages, pas seulement le pourcentage. « Vérification impossible » est un avertissement. Sur iPhone 15 et modèles ultérieurs, notez aussi le nombre de cycles, la date de fabrication et la première utilisation.',
      },
      {
        title: 'Demandez-vous si c’est logique',
        where: null,
        body: 'Un vieil iPhone qui affiche près de 100 % demande une explication. La batterie a peut-être été remplacée correctement : demandez la facture. Sans explication, méfiez-vous.',
      },
      {
        title: 'Utilisez-le débranché',
        where: null,
        body: 'Notez le pourcentage, puis filmez, lisez une vidéo et passez un appel pendant les autres vérifications. Une chute soudaine ou une extinction est un avertissement.',
      },
      {
        title: 'Vérifiez le verrouillage opérateur',
        where: 'Réglages > Général > Informations',
        body: '« Aucune restriction de SIM » signifie qu’il marche avec tous les opérateurs. Un nom d’opérateur signifie qu’il est lié à celui-ci.',
      },
      {
        title: 'En dernier : faites-le effacer devant vous',
        where: null,
        body: 'Après l’effacement, l’écran « Bonjour » doit apparaître, et la configuration ne doit pas demander le compte de l’ancien propriétaire.',
      },
    ],
    stopTitle: 'N’achetez pas si',
    stops: [
      'L’écran indique « iPhone verrouillé par le propriétaire »',
      'Le vendeur refuse ces vérifications',
      'L’écran se décolle, ou le téléphone est gonflé ou très chaud',
    ],
    limitsTitle: 'Ce que cette app peut faire ou non',
    limits:
      'Les prochaines versions compareront plusieurs sources et signaleront ce qui ne concorde pas. Mais si les données de la batterie ont été modifiées, toute app qui les lit peut être trompée, y compris celle-ci. Aucune app ne peut prouver qu’une batterie est d’origine.',
    safest:
      'Le plus sûr est de faire inspecter le téléphone par Apple ou un réparateur agréé avant de payer.',
    sourcesTitle: 'Sources',
    sources: [
      {
        kind: 'Apple',
        title: 'Si vous voulez acheter un iPhone d’occasion',
        url: 'https://support.apple.com/fr-fr/104999',
      },
      {
        kind: 'Apple',
        title: 'Historique des pièces et des réparations de l’iPhone',
        url: 'https://support.apple.com/fr-fr/102658',
      },
      {
        kind: 'Apple',
        title: 'Batterie et performances de l’iPhone',
        url: 'https://support.apple.com/fr-fr/101575',
      },
      {
        kind: 'Apple',
        title: 'Verrouillage d’activation',
        url: 'https://support.apple.com/fr-fr/108794',
      },
      {
        kind: 'Article de presse en anglais, non confirmé par Apple',
        title: 'Des outils qui réinitialisent l’état de la batterie (VietNamNet, 2019)',
        url: 'https://vietnamnet.vn/en/device-turning-old-iphones-into-new-ones-available-in-vietnam-545547.html',
      },
    ],
  },
  about: {
    title: 'À propos',
    author: 'Créée par',
    contact: 'Contacter par e-mail',
    github: 'GitHub',
    source: 'Code source',
    licence: 'Open source, licence MIT',
    version: 'Version',
    device: 'Appareil',
    system: 'Système',
    host: 'Exécutée dans',
    hosts: {
      'expo-go': 'Expo Go',
      'own-build': 'App installée',
      browser: 'Navigateur web',
    },
    notReported: 'Non communiqué',
    independent:
      'App indépendante, non affiliée à Apple Inc. ni approuvée par elle. iPhone est une marque d’Apple Inc.',
  },
  privacy: {
    title: 'Confidentialité',
    points: [
      'Pas de compte, de publicité ni de pistage',
      'Cette version n’enregistre que votre choix de langue, sur cet iPhone',
      'Elle n’envoie rien à l’auteur',
    ],
    links:
      'Les liens s’ouvrent dans votre navigateur. Les sites visités ont leurs propres règles de confidentialité.',
    draft: 'Brouillon : une politique complète sera publiée avant la sortie.',
  },
  disclaimer: {
    title: 'Avertissement',
    items: [
      {
        title: 'Les résultats sont des estimations',
        body: 'Ils dépendent des données disponibles et peuvent être faux ou incomplets.',
      },
      {
        title: 'Une anomalie n’est pas une preuve',
        body: 'Elle ne montre pas qu’une batterie ou ses informations ont été manipulées. Ne vous fondez pas sur un seul résultat pour accuser un vendeur, refuser un remboursement ou acheter.',
      },
      {
        title: 'La détection n’est pas garantie',
        body: 'L’app ne peut pas promettre de repérer une batterie défectueuse, remplacée ou modifiée. Elle ne remplace pas une inspection par Apple ou un technicien qualifié.',
      },
      {
        title: 'Les tests vident votre iPhone',
        body: 'Enregistrez votre travail, et n’en lancez pas si vous pourriez avoir besoin d’appeler les secours.',
      },
    ],
    dangerTitle: 'Gonflé, très chaud, fumée ou fuite ?',
    dangerBody:
      'Cessez de l’utiliser et de le recharger. Ne lancez aucun test. Contactez Apple ou un technicien.',
  },
};
