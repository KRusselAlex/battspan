import { displayRate } from '@/core/battery/level-rate';
import { signed } from '@/core/format-signed';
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
  percent: (value) => `${value} %`,
  signed,
  onboarding: {
    next: 'Continuer',
    start: 'J’ai compris, commencer',
    steps: [
      {
        title: 'Testez la batterie, pas le pourcentage',
        subtitle: 'Voyez les données, et à quel point elles sont sûres.',
      },
      { title: 'iOS fixe des limites', subtitle: 'Elles valent pour toutes les apps.' },
      {
        title: 'Vos données restent sur cet iPhone',
        subtitle: 'Pas de compte. L’app n’envoie rien.',
      },
    ],
    scales: {
      exact: 'Valeur exacte : un trait',
      range: 'Estimation : une plage',
      missing: 'Valeur absente : rien',
      example: 'Ce sont des exemples, pas votre batterie.',
    },
    limits: {
      canTitle: 'Une app peut',
      can: [
        'Lire le niveau de la batterie et la recharge',
        'Lire un fichier que vous choisissez',
        'Lancer des tests quand elle est ouverte',
      ],
      cannotTitle: 'Une app ne peut pas',
      cannot: [
        'Lire seule l’état de la batterie',
        'Surveiller la batterie sans interruption',
        'Voir ce que consomment les autres apps',
        'Fonctionner quand l’iPhone est éteint',
      ],
      now: 'L’app dit quand une valeur manque. Elle ne devine jamais.',
    },
    know: {
      title: 'Bon à savoir',
      items: [
        'Les résultats sont des estimations et peuvent être faux',
        'Une anomalie ne prouve pas une manipulation',
        'L’app ne remplace pas un technicien',
        'App indépendante, non affiliée à Apple',
      ],
      link: 'Avertissement complet',
    },
  },
  health: {
    label: 'Capacité maximum',
    hint: 'Un nombre entier de 1 à 100',
    error: 'Entrez un nombre entier de 1 à 100.',
    enteredByYou: 'Saisi par vous',
    save: 'Enregistrer',
    remove: 'Supprimer ce chiffre',
    whereTitle: 'Où le trouver',
    steps: [
      'Ouvrez Réglages, puis Batterie',
      'Touchez État de santé de la batterie',
      'Copiez Capacité maximum',
    ],
    warning:
      'C’est ce que l’iPhone affiche. Ce chiffre peut être gonflé : Battspan ne le prend jamais pour une preuve.',
  },
  tips: {
    title: 'Faire durer la batterie',
    ageingTitle: 'Ralentir le vieillissement',
    cool: { title: 'Gardez-le au frais', detail: 'Évitez les lieux à plus de 35 °C' },
    optimised: {
      title: 'Gardez la recharge optimisée',
      detail: 'Réglages > Batterie > État de santé de la batterie',
    },
    phoneCase: { title: 'Il chauffe en charge ?', detail: 'Retirez l’étui' },
    storage: { title: 'Rangé pendant des mois ?', detail: 'Laissez-le à environ 50 %' },
    todayTitle: 'Tenir plus longtemps aujourd’hui',
    lowPower: {
      title: 'Mode économie d’énergie',
      detail: 'Assombrit l’écran et réduit les animations',
    },
    brightness: {
      title: 'Activez la luminosité automatique',
      detail: 'L’écran s’adapte à la lumière ambiante',
    },
    wifi: { title: 'Préférez le Wi-Fi', detail: 'Consomme moins que le réseau cellulaire' },
    source: {
      title: 'Lire les conseils d’Apple',
      detail: 'apple.com',
      url: 'https://www.apple.com/fr/batteries/maximizing-performance/',
    },
  },
  online: {
    title: 'Vérifier en ligne',
    subtitle: 'Les pages et la chaîne d’Apple. L’app ne leur envoie aucune donnée.',
    links: [
      {
        title: 'Garantie et couverture',
        detail: 'checkcoverage.apple.com',
        url: 'https://checkcoverage.apple.com/',
      },
      {
        title: 'Une pièce a-t-elle été remplacée ?',
        detail: 'support.apple.com',
        url: 'https://support.apple.com/fr-fr/102658',
      },
      {
        title: 'Remplacement de la batterie',
        detail: 'support.apple.com',
        url: 'https://support.apple.com/fr-fr/iphone/repair/battery-replacement',
      },
      {
        title: 'Trouver un réparateur agréé',
        detail: 'locate.apple.com',
        url: 'https://locate.apple.com/',
      },
      {
        title: 'Contacter l’assistance Apple',
        detail: 'getsupport.apple.com',
        url: 'https://getsupport.apple.com/',
      },
      {
        title: 'Vidéos d’Apple Support (en anglais)',
        detail: 'youtube.com/applesupport',
        url: 'https://www.youtube.com/applesupport',
      },
    ],
    realTitle: 'Est-ce vraiment une page d’Apple ?',
    realChecks: [
      'Cherchez .apple.com juste avant le premier /',
      'Apple ne demande jamais votre code d’accès',
      'Appel inattendu ? Raccrochez et utilisez un lien d’ici',
    ],
    scam: { title: 'Repérer une arnaque', url: 'https://support.apple.com/fr-fr/102568' },
  },
  deleteAll: {
    title: 'Supprimer toutes les données ?',
    subtitle: 'Cette action est irréversible.',
    removesTitle: 'Seront supprimés',
    health: 'L’état de la batterie que vous avez saisi',
    battery: 'Les niveaux enregistrés et les résultats des tests',
    analytics: 'Les valeurs de batterie des fichiers d’analyse',
    reports: 'Les rapports gardés dans l’historique',
    language: 'Votre choix de langue',
    introduction: 'La trace de votre passage dans l’introduction, qui s’affichera de nouveau',
    backup: 'Une sauvegarde antérieure de l’iPhone peut encore contenir ces données.',
    confirm: 'Supprimer toutes les données',
    keep: 'Garder mes données',
  },
  dashboard: {
    status: 'Données insuffisantes',
    title: 'Pas encore de diagnostic',
    body: 'Cette première version ne peut pas encore juger une batterie. Le guide d’achat, les tests de batterie et l’import de fichiers d’analyse sont prêts.',
    estimated: 'État estimé',
    reported: 'État affiché par l’iPhone',
    cycles: 'Nombre de cycles',
    needsFile: 'Nécessite un fichier d’analyse',
    fromFile: 'De votre dernier fichier d’analyse',
    notInFile: 'Il manque une valeur dans le fichier',
    seeFile: 'Voir toutes les valeurs',
    fromSettings: 'À copier depuis les Réglages',
  },
  buyerCard: {
    title: 'Vous achetez un iPhone d’occasion ?',
    body: 'Ne vous fiez ni à la parole du vendeur ni au pourcentage de la batterie. Ce pourcentage peut être gonflé.',
    button: 'Voir les vérifications',
  },
  battery: {
    unknown: 'inconnu',
    states: {
      unknown: 'État de charge inconnu',
      unplugged: 'Débranché',
      charging: 'En charge',
      full: 'Plein, branché',
    },
    change: (from, to) => (from === to ? `${from} %` : `De ${from} % à ${to} %`),
    rate: (rate) => {
      const { low, high } = displayRate(rate);
      const text = (value: number) => String(value).replace('.', ',');
      return `${text(low)}–${text(high)} % par heure`;
    },
    chartNote:
      'iOS donne le niveau par paliers de 5 % : la bande montre où peut se trouver le vrai niveau. Les barres du bas indiquent la recharge. Les zones vides n’ont pas été observées.',
  },
  monitoring: {
    toggle: 'Enregistrer le niveau',
    limit: 'Fonctionne seulement quand Battspan est ouvert à l’écran.',
    now: 'Niveau de la batterie',
    today: 'Aujourd’hui',
    empty: 'Rien d’enregistré aujourd’hui.',
    observed: (time) => `Observé pendant ${time}`,
    periods: 'Périodes observées',
    gaps: 'iOS met en pause les apps que vous n’utilisez pas : les trous sont normaux.',
  },
  tests: {
    intro: 'Choisissez un test. Il mesure la vitesse à laquelle la batterie se vide ou se recharge.',
    running: 'Un test est en cours',
    returnToTest: 'Revenir au test',
    results: 'Résultats',
    kinds: {
      mixed: {
        name: 'Usage mixte',
        detail: 'Le meilleur premier test. Écran fixe et graphismes animés',
      },
      idle: { name: 'Repos', detail: 'Écran allumé, sans activité. Plus lent' },
      browsing: { name: 'Navigation web', detail: 'Des pages web s’ouvrent et défilent' },
      video: { name: 'Vidéo', detail: 'Un clip muet, répété. Un effort régulier et courant' },
      graphics: { name: 'Graphismes', detail: 'Effort intense. L’iPhone chauffe' },
      charging: {
        name: 'Recharge',
        detail: 'La vitesse de votre chargeur, jusqu’à 80 %',
      },
    },
  },
  prepare: {
    workload: {
      mixed: 'L’app alterne écran fixe et graphismes animés toutes les 5 minutes.',
      idle: 'L’écran reste allumé et rien ne bouge.',
      browsing:
        'L’app ouvre et fait défiler des pages web enregistrées dans l’app. Elle ne contacte aucun site : la connexion Wi-Fi ou mobile n’est donc pas testée.',
      video:
        'L’app répète un court clip muet. Il est enregistré dans l’app : rien ne vient d’internet.',
      graphics:
        'L’app dessine et calcule sans arrêt, donc l’iPhone chauffe. Ne le couvrez pas et ne le laissez pas sans surveillance.',
      charging: 'L’écran reste allumé pendant la recharge. N’utilisez pas l’iPhone.',
    },
    neededTitle: 'Nécessaire pour commencer',
    power: {
      drain: { ready: 'Débranché', fix: 'Débranchez le chargeur' },
      charge: { ready: 'En charge', fix: 'Branchez le chargeur' },
    },
    level: {
      drain: (level, lowest) =>
        level >= lowest
          ? `Batterie à ${level} %`
          : `Batterie à ${level} %. Rechargez jusqu’à ${lowest} % ou plus`,
      charge: (level, highest) =>
        level <= highest
          ? `Batterie à ${level} %`
          : `Batterie à ${level} %. Commencez à ${highest} % ou moins, car la recharge ralentit après 80 %`,
    },
    adviceTitle: 'Pour un résultat fiable',
    advice: {
      drain: [
        'Réglez la luminosité au milieu et désactivez la luminosité automatique',
        'N’activez pas le mode économie d’énergie',
        'Laissez Battspan ouvert jusqu’à la fin',
        'Gardez un autre téléphone pour les urgences',
      ],
      charge: [
        'Utilisez un chargeur et un câble fiables',
        'La prochaine fois, gardez le même chargeur et le même câble pour comparer',
        'Gardez l’iPhone à l’abri du soleil, et pas sur un lit ou un coussin',
        'Laissez Battspan ouvert jusqu’à la fin',
      ],
    },
    lengthTitle: 'Combien de temps ?',
    length: {
      drain:
        'Souvent de 1 à 3 heures. Le test s’arrête seul après trois baisses du niveau, à 20 %, ou si vous branchez le chargeur.',
      charge:
        'Souvent de 30 minutes à 1 heure. Le test s’arrête seul quand il a assez de données, à 80 %, ou si vous débranchez.',
    },
    start: 'Commencer le test',
    notReady: 'Le bouton de départ apparaît quand les deux points sont prêts.',
  },
  run: {
    started: 'Commencé à',
    startLevel: (level) => `${level} % au départ`,
    elapsed: 'Temps écoulé',
    changes: { drain: 'Baisses chronométrées', charge: 'Hausses chronométrées' },
    changesDetail: 'D’affilée, sans interruption',
    away: (time) =>
      `Non observé pendant ${time}. La mesure recommence après chaque interruption.`,
    keepOpen:
      'Gardez cet écran ouvert. Il se met à jour une fois par minute pour consommer moins.',
    warm: 'L’iPhone chauffe',
    tooHot: 'S’il devient trop chaud pour être tenu, arrêtez le test. L’effort s’arrête aussi si vous quittez cet écran.',
    videoFailed:
      'La vidéo n’a pas pu être lue : ce n’est donc pas un test vidéo. Arrêtez-le et recommencez.',
    browserFailed:
      'Les pages web n’ont pas pu s’ouvrir : ce n’est donc pas un test de navigation. Arrêtez-le et recommencez.',
    chargeEnd: 'Il faut aussi 30 minutes entre la première et la dernière hausse, ou 80 %.',
    end: 'Arrêter le test',
  },
  result: {
    drain: {
      rateTitle: 'Batterie utilisée',
      quality: {
        low: 'Résultat approximatif : seulement deux baisses chronométrées.',
        moderate: 'Au moins trois baisses ont été chronométrées.',
      },
      noRateReason: (changes) =>
        changes < 2
          ? 'Le niveau n’a pas assez baissé sans interruption. Il faut au moins deux baisses.'
          : 'Le niveau a baissé trop vite pour être chronométré. Relancez le test.',
      meaning:
        'Un seul résultat ne suffit pas. Refaites le test dans quelques semaines, sur le même téléphone avec les mêmes réglages, pour voir une évolution.',
      method:
        'Nous chronométrons les baisses du niveau, de la première à la dernière. La plage couvre seulement les erreurs de temps. iOS peut aussi se tromper sur le niveau lui-même. Cette méthode est nouvelle et n’a pas été comparée à un appareil de mesure.',
    },
    charge: {
      rateTitle: 'Batterie rechargée',
      quality: {
        low: 'Résultat approximatif : seulement deux hausses chronométrées.',
        moderate: 'Au moins trois hausses ont été chronométrées.',
      },
      noRateReason: (changes) =>
        changes < 2
          ? 'Le niveau n’a pas assez monté sans interruption. Il faut au moins deux hausses.'
          : 'Le niveau a monté trop vite pour être chronométré. Commencez le test à un niveau plus bas.',
      meaning:
        'Ce résultat en dit peu sur l’état de la batterie. La vitesse dépend surtout du chargeur, du câble, de la chaleur et de ce que fait l’iPhone. Comparez seulement des tests faits avec le même chargeur et le même câble.',
      method:
        'Nous chronométrons les hausses du niveau, de la première à la dernière, en dessous de 80 %. La plage couvre seulement les erreurs de temps. Ce n’est pas la puissance de votre chargeur en watts. Cette méthode est nouvelle et n’a pas été comparée à un appareil de mesure.',
    },
    noRate: 'Pas de résultat',
    endedTitle: 'Pourquoi le test s’est arrêté',
    endReasons: {
      complete: 'Le test avait assez de données.',
      lowBattery: 'La batterie a atteint 20 %.',
      pluggedIn: 'Le chargeur a été branché.',
      charged: 'La batterie a atteint 80 %. Au-delà, l’iPhone se recharge plus lentement.',
      unplugged: 'Le chargeur a été débranché.',
      stopped: 'Vous l’avez arrêté.',
      interrupted: 'L’app a été fermée ou l’iPhone était éteint.',
    },
    meaningTitle: 'Est-ce bon ou mauvais ?',
    methodTitle: 'Comment c’est calculé',
    remove: 'Supprimer ce résultat',
  },
  interrupted: {
    title: 'Votre iPhone s’est-il éteint ?',
    stopped: (test) => `Votre test « ${test} » s’est arrêté trop tôt.`,
    answer: 'Répondre',
    lastReading: 'Dernier niveau lu',
    reopened: 'App rouverte',
    question: 'Que s’est-il passé ?',
    causes: {
      shutdown: 'Il s’est éteint tout seul',
      switchedOff: 'Je l’ai éteint',
      leftApp: 'J’ai fermé ou quitté l’app',
      unsure: 'Je ne sais pas',
    },
    choose: 'Choisissez une réponse pour continuer.',
    why: 'L’app ne peut pas voir une extinction : seule votre réponse peut le dire. S’éteindre avec de la charge restante peut être le signe d’une batterie faible.',
    save: 'Enregistrer la réponse',
    discard: 'Supprimer ce test',
    yourAnswer: 'Votre réponse',
    change: 'Modifier votre réponse',
    shutdownMeaning:
      'Une batterie faible, le froid ou un problème logiciel peuvent en être la cause. Si cela se reproduit, faites tester la batterie.',
  },
  importFile: {
    title: 'Importer un fichier d’analyse',
    subtitle: 'À faire dans l’app Réglages de l’iPhone, puis revenez ici.',
    steps: [
      'Touchez Confidentialité et sécurité',
      'Touchez Analyse et améliorations, puis Données d’analyse',
      'Ouvrez le fichier le plus récent dont le nom commence par « Analytics- »',
      'Touchez le bouton de partage, puis Enregistrer dans Fichiers',
      'Revenez ici et choisissez ce fichier',
    ],
    noFileTitle: 'Aucun fichier dans la liste ?',
    noFile:
      'Activez le partage de l’analyse de l’iPhone sur l’écran Analyse et améliorations, puis revérifiez après un jour ou deux. Ce réglage envoie aussi des données d’analyse à Apple. Vous pourrez le désactiver ensuite.',
    privateTitle: 'Est-ce privé ?',
    private:
      'Oui. Battspan lit le fichier sur cet iPhone et ne garde que la date, la version d’iOS et les valeurs de la batterie. Le fichier contient aussi des données personnelles : ne l’envoyez pas à d’autres. Sur l’iPhone de quelqu’un d’autre, demandez d’abord son accord.',
    choose: 'Choisir un fichier',
    reading: 'Lecture du fichier…',
    errors: {
      noBattery: {
        title: 'Aucune valeur de batterie trouvée',
        body: 'Rien n’a été importé. Vérifiez que le nom commence par « Analytics- ». Si c’est le cas, essayez un fichier d’un autre jour.',
      },
      unreadable: {
        title: 'Le fichier n’a pas pu être lu',
        body: 'Rien n’a été importé. Le fichier est peut-être endommagé. Essayez celui d’un autre jour.',
      },
    },
  },
  analytics: {
    title: 'Fichier d’analyse',
    recorded: (date) => `Enregistré le ${date}`,
    unknownDate: 'Date inconnue',
    compareTitle: 'Et si les deux diffèrent ?',
    compare:
      'Cela mérite une vérification, mais ne prouve rien. Raisons possibles : la batterie a été recalibrée ou remplacée, Apple calcule son pourcentage autrement, ou les données ont été modifiées. Apple n’explique pas ces valeurs. Apple ou un réparateur agréé peut tester la batterie.',
    values: 'Valeurs du fichier',
    notFound: 'Non trouvées',
    unusable: 'Inutilisable',
    units: {
      percent: (value) => `${value} %`,
      capacity: (value) => `${value} mAh`,
      cycles: (value) => `${value} cycles`,
    },
    fields: {
      last_value_MaximumCapacityPercent: 'Capacité maximum',
      last_value_NominalChargeCapacity: 'Capacité actuelle',
      last_value_NCCMax: 'Capacité la plus haute enregistrée',
      last_value_NCCMin: 'Capacité la plus basse enregistrée',
      last_value_AppleRawMaxCapacity: 'Capacité brute',
      last_value_DesignCapacity: 'Capacité d’origine prévue',
      last_value_CycleCount: 'Nombre de cycles',
    },
    limits:
      'Les petits noms sont ceux du fichier. Apple ne publie pas leur sens : le nôtre est une lecture prudente, vérifiée sur un seul vrai fichier. Si les données de la batterie ont été modifiées, ce fichier peut aussi être faux.',
    remove: 'Supprimer ces données',
  },
  gap: {
    title: 'Capacité de la batterie',
    declared: 'Affiché par l’iPhone',
    estimated: 'Notre estimation',
    range: ({ low, high }) => `${low}–${high} %`,
    about: (value) => `environ ${value} %`,
    difference: 'Différence',
    points: (value) => (Math.abs(value) <= 1 ? 'point' : 'points'),
    levels: {
      big: {
        title: 'Grande différence',
        body: 'La batterie contient peut-être nettement moins que ce que l’iPhone affiche. Faites-la tester avant de croire le pourcentage.',
      },
      some: {
        title: 'Une certaine différence',
        body: 'À surveiller. Importez un autre fichier dans quelques semaines.',
      },
      small: {
        title: 'Les deux chiffres sont proches',
        body: 'Cela ne prouve pas à lui seul que la batterie est bonne.',
      },
      higher: {
        title: 'Notre estimation est plus haute',
        body: 'La capacité la plus haute n’a peut-être pas été enregistrée. Notre estimation est moins fiable ici.',
      },
    },
    note: 'Notre estimation est la capacité actuelle ÷ la plus haute enregistrée par cette batterie. La plage prévoit 5 % d’écart, car la capacité d’origine est incertaine. Une différence ne prouve rien à elle seule. Ces 5 % et la limite rouge de 10 points sont nos choix.',
  },
  compare: {
    title: 'Comparer deux fichiers',
    choose: 'Comparer le fichier le plus récent avec',
    days: (days) => (days <= 1 ? `${days} jour d’écart` : `${days} jours d’écart`),
    change: (change, unit) =>
      change === 0 ? 'Aucun changement' : `${signed(change)} ${unit}`.trim(),
    cyclesTitle: 'Le nombre de cycles a baissé',
    cycles:
      'Il devrait seulement augmenter. Raisons possibles : la batterie a été remplacée, les fichiers viennent de deux iPhone, ou iOS compte autrement. Vérifiez les réparations passées.',
    iosChanged: (before, after) =>
      `iOS est passé de ${before} à ${after}. Cela suffit parfois à changer ces valeurs.`,
    note: 'Comparez seulement des fichiers du même iPhone. De petites variations sont normales, car la batterie se recalibre. Deux fichiers ne montrent pas une tendance.',
  },
  report: {
    title: 'Rapport de batterie',
    see: 'Voir le rapport',
    intro: 'Vos résultats, comment ils sont calculés et ce qu’ils ne disent pas.',
    share: 'Enregistrer ou partager le PDF',
    making: 'Création du PDF…',
    failed: 'Le PDF n’a pas pu être créé. Réessayez.',
    keep: 'Garder dans l’historique',
    kept: 'Gardé dans l’historique',
    history: 'Historique des rapports',
    keptNote: 'Gardé sur cet iPhone tel quel. Il ne change pas quand vos données ou l’app changent.',
    noEstimate: 'Sans estimation',
    remove: 'Supprimer de l’historique',
    methods: (list) => `Versions des calculs : ${list}`,
    privacy:
      'Le PDF contient les résultats de cette page et rien d’autre : ni nom, ni numéro de série. Il va seulement là où vous l’envoyez.',
    status: {
      investigate: {
        title: 'À examiner de plus près',
        body: 'Certaines valeurs de la batterie ne concordent pas. L’app ne peut pas dire pourquoi.',
      },
      attention: {
        title: 'À surveiller',
        body: 'La batterie contient peut-être un peu moins que ce que l’iPhone affiche. Cela peut être normal.',
      },
      normal: {
        title: 'Rien à vérifier trouvé',
        body: 'Les valeurs disponibles concordent. Cela ne prouve pas que la batterie est bonne.',
      },
      insufficient: {
        title: 'Données insuffisantes',
        body: 'Il n’y a pas assez de données pour juger la batterie. Cela ne veut pas dire qu’il y a un problème.',
      },
    },
    shutdown: {
      title: 'Extinctions que vous avez signalées',
      body: 'Vous avez signalé que l’iPhone s’est éteint tout seul. Cela peut être le signe d’une batterie faible.',
      confidence:
        'Confiance : faible. Cela repose sur votre réponse. L’app ne peut voir ni une extinction, ni sa cause.',
      note: 'C’est le dernier niveau lu avant l’extinction. Il était peut-être plus bas quand l’iPhone s’est éteint.',
      next: [
        'S’il s’éteint encore, notez le niveau de la batterie et demandez à Apple ou à un réparateur agréé de la tester',
      ],
    },
    confidence: {
      low: 'Confiance : faible. Apple ne publie pas le sens de ces valeurs, et notre méthode n’a pas été validée.',
      notAssessable: 'Confiance : impossible à évaluer.',
    },
    noCapacity: 'Pas d’estimation : il faut un fichier d’analyse avec les valeurs de capacité.',
    changes: (from, to) => `Changements entre le ${from} et le ${to}`,
    away: (time) => `Non observé pendant ${time}.`,
    unknownTitle: 'Ce que ce rapport ne peut pas dire',
    unknown: [
      'Si la batterie est d’origine ou a été remplacée',
      'Si ses données ont été modifiées',
      'Sa vraie capacité, qui demande un matériel de laboratoire',
      'Si elle fournit encore assez de puissance en cas de forte demande',
    ],
    noTest: 'Sa vitesse de décharge, car aucun test n’a été terminé',
    nextTitle: 'Que faire ensuite',
    next: {
      investigate: [
        'Demandez à Apple ou à un réparateur agréé de tester la batterie',
        'Vérifiez les réparations passées : Réglages > Général > Informations',
        'Si vous achetez cet iPhone, ne vous fiez pas au pourcentage',
        'Importez un autre fichier dans une ou deux semaines, pour voir si la différence reste',
      ],
      attention: [
        'Importez un autre fichier dans quelques semaines',
        'Lancez un test de batterie, puis refaites-le plus tard avec les mêmes réglages',
      ],
      normal: [
        'Si la batterie semble faible, faites-la tester quand même',
        'Importez un autre fichier dans quelques mois',
      ],
      insufficient: [
        'Importez un fichier d’analyse récent',
        'Lancez un test d’usage mixte',
        'Ne décidez pas d’un achat avec ce rapport',
      ],
    },
    methodTitle: 'Comment ces résultats sont obtenus',
    shareFormula: 'Notre estimation = capacité actuelle ÷ capacité la plus haute enregistrée × 100',
    proofTitle: 'Cela peut-il prouver une manipulation ?',
    proof:
      'Non. L’app lit ce que la batterie déclare. Si ces données ont été modifiées, ce rapport peut aussi être faux. Une différence peut aussi avoir des causes ordinaires, comme un recalibrage ou une batterie neuve.',
    madeOn: (model, version) =>
      `Créé avec Battspan ${version} sur cet appareil : ${model}. Méthode et sources : github.com/KRusselAlex/battspan`,
    otherPhone:
      'Un fichier d’analyse ne nomme pas son iPhone. Vérifiez qu’il vient de l’iPhone que vous jugez. Les tests de batterie décrivent toujours l’appareil ci-dessus.',
  },
  reports: {
    files: 'Fichiers importés',
    importBody: 'Lisez le nombre de cycles et la capacité dans un fichier créé par votre iPhone.',
    second: 'Importez un deuxième fichier d’un autre jour pour voir ce qui a changé.',
    title: 'Aucun rapport',
    body: 'Un rapport demande un fichier d’analyse ou un test de batterie terminé.',
  },
  settings: {
    language: 'Langue',
    help: 'Aide',
    buyerGuide: 'Acheter un iPhone d’occasion',
    tips: 'Conseils pour la batterie',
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
      'L’app n’enregistre que vos réglages et les données de votre batterie, sur cet iPhone',
      'Elle n’envoie rien à l’auteur',
      'Vous pouvez tout supprimer dans les Réglages',
    ],
    backup: 'Les sauvegardes de l’iPhone peuvent inclure ces données.',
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
