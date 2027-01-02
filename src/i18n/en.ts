import { displayRate } from '@/core/battery/level-rate';
import { signed } from '@/core/format-signed';

/** English is the reference: `fr.ts` must have exactly the same shape. */
export const en = {
  appName: 'Battspan',
  tagline: 'Don’t just trust the battery percentage. Test the battery.',
  tabs: {
    dashboard: 'Dashboard',
    monitoring: 'Monitoring',
    tests: 'Tests',
    reports: 'Reports',
    settings: 'Settings',
  },
  common: { missing: 'Missing', notBuilt: 'Not available in this version yet.', back: 'Back' },
  percent: (value: number) => `${value}%`,
  signed,
  onboarding: {
    next: 'Continue',
    start: 'I understand, start',
    steps: [
      {
        title: 'Test the battery, not the percentage',
        subtitle: 'See the evidence, and how sure we are.',
      },
      { title: 'iOS sets some limits', subtitle: 'They apply to every app.' },
      {
        title: 'Your data stays on this iPhone',
        subtitle: 'No account. The app sends nothing.',
      },
    ],
    scales: {
      exact: 'Exact reading: a line',
      range: 'Estimate: a range',
      missing: 'Missing: left empty',
      example: 'These are examples, not your battery.',
    },
    limits: {
      canTitle: 'An app can',
      can: [
        'Read battery level and charging',
        'Read a file you choose',
        'Run tests while it is open',
      ],
      cannotTitle: 'An app cannot',
      cannot: [
        'Read battery health by itself',
        'Watch your battery without gaps',
        'See what other apps use',
        'Run while iPhone is off',
      ],
      now: 'The app says when a value is missing. It never guesses.',
    },
    know: {
      title: 'Good to know',
      items: [
        'Results are estimates and can be wrong',
        'An anomaly is not proof of tampering',
        'Not a replacement for a technician',
        'Independent, not affiliated with Apple',
      ],
      link: 'Full disclaimer',
    },
  },
  health: {
    label: 'Maximum Capacity',
    hint: 'A whole number from 1 to 100',
    error: 'Enter a whole number from 1 to 100.',
    enteredByYou: 'Entered by you',
    save: 'Save',
    remove: 'Remove this figure',
    whereTitle: 'Where to find it',
    steps: ['Open Settings, then Battery', 'Tap Battery Health', 'Copy Maximum Capacity'],
    warning:
      'This is what the iPhone displays. It can be boosted, so Battspan never treats it as proof.',
  },
  tips: {
    title: 'Make your battery last',
    ageingTitle: 'Slow down ageing',
    cool: { title: 'Keep it cool', detail: 'Avoid places above 35 °C' },
    optimised: {
      title: 'Keep Optimised Charging on',
      detail: 'Settings > Battery > Battery Health',
    },
    phoneCase: { title: 'Hot while charging?', detail: 'Take the case off' },
    storage: { title: 'Storing it for months?', detail: 'Leave it around 50%' },
    todayTitle: 'Get more from today',
    lowPower: { title: 'Use Low Power Mode', detail: 'Dims the screen and reduces animations' },
    brightness: { title: 'Turn on Auto-Brightness', detail: 'The screen adapts to the light around you' },
    wifi: { title: 'Prefer Wi-Fi', detail: 'Uses less than mobile data' },
    source: {
      title: 'Read Apple’s advice',
      detail: 'apple.com',
      url: 'https://www.apple.com/batteries/maximizing-performance/',
    },
  },
  online: {
    title: 'Check online',
    subtitle: 'Apple’s own pages and channel. The app sends them no data.',
    links: [
      {
        title: 'Warranty and coverage',
        detail: 'checkcoverage.apple.com',
        url: 'https://checkcoverage.apple.com/',
      },
      {
        title: 'Was a part replaced?',
        detail: 'support.apple.com',
        url: 'https://support.apple.com/en-us/102658',
      },
      {
        title: 'Battery replacement',
        detail: 'support.apple.com',
        url: 'https://support.apple.com/iphone/repair/battery-replacement',
      },
      {
        title: 'Find an authorised repairer',
        detail: 'locate.apple.com',
        url: 'https://locate.apple.com/',
      },
      {
        title: 'Contact Apple Support',
        detail: 'getsupport.apple.com',
        url: 'https://getsupport.apple.com/',
      },
      {
        title: 'Apple Support videos',
        detail: 'youtube.com/applesupport',
        url: 'https://www.youtube.com/applesupport',
      },
    ],
    realTitle: 'Is a page really Apple’s?',
    realChecks: [
      'Look for .apple.com just before the first /',
      'Apple never asks for your passcode',
      'Unexpected call? Hang up and use a link here',
    ],
    scam: { title: 'How to spot a scam', url: 'https://support.apple.com/en-us/102568' },
  },
  deleteAll: {
    title: 'Delete all data?',
    subtitle: 'This cannot be undone.',
    removesTitle: 'This removes',
    health: 'The reported health you entered',
    battery: 'Recorded battery levels and test results',
    analytics: 'Battery values from Analytics files',
    reports: 'Reports kept in your history',
    language: 'Your language choice',
    introduction: 'The record that you have seen the introduction, so it will show again',
    backup: 'An iPhone backup made earlier may still contain this data.',
    confirm: 'Delete all data',
    keep: 'Keep my data',
  },
  dashboard: {
    status: 'Insufficient data',
    title: 'No diagnosis yet',
    body: 'This early version cannot judge a battery yet. The buyer guide, the battery tests and the Analytics import are ready.',
    estimated: 'Estimated health',
    reported: 'Reported health',
    cycles: 'Cycle count',
    needsFile: 'Needs an Analytics file',
    fromFile: 'From your latest Analytics file',
    notInFile: 'The file lacks a value we need',
    seeFile: 'See all values',
    fromSettings: 'Copy it from iPhone Settings',
  },
  buyerCard: {
    title: 'Buying a used iPhone?',
    body: 'Don’t rely on the seller’s word or on the battery percentage. The percentage can be boosted.',
    button: 'See what to check',
  },
  battery: {
    unknown: 'unknown',
    states: {
      unknown: 'Charging state unknown',
      unplugged: 'Unplugged',
      charging: 'Charging',
      full: 'Full, plugged in',
    },
    change: (from: number, to: number) => (from === to ? `${from}%` : `${from}% to ${to}%`),
    rate: (rate: { low: number; high: number }) => {
      const { low, high } = displayRate(rate);
      return `${low}–${high}% per hour`;
    },
    chartNote:
      'iOS gives apps the level in 5% steps, so the band shows where the true level may be. Bars at the bottom show charging. Empty areas were not observed.',
  },
  monitoring: {
    toggle: 'Record battery level',
    limit: 'Works only while Battspan is open on the screen.',
    now: 'Battery level',
    today: 'Today',
    empty: 'Nothing recorded yet today.',
    observed: (time: string) => `Observed for ${time}`,
    periods: 'Observed periods',
    gaps: 'iOS pauses apps you are not using, so gaps are normal.',
  },
  tests: {
    intro: 'Choose a test. It measures how fast your battery drains or charges.',
    running: 'A test is running',
    returnToTest: 'Return to the test',
    results: 'Results',
    kinds: {
      mixed: { name: 'Mixed use', detail: 'Best first test. Still screen and moving graphics' },
      idle: { name: 'Idle', detail: 'Screen on, doing nothing. Slower' },
      browsing: { name: 'Browsing', detail: 'Web pages open and scroll' },
      video: { name: 'Video', detail: 'A silent clip, repeated. A steady, everyday load' },
      graphics: { name: 'Graphics', detail: 'Heavy load. The iPhone gets warm' },
      charging: { name: 'Charging', detail: 'How fast your charger fills the battery, up to 80%' },
    },
  },
  prepare: {
    workload: {
      mixed: 'The app switches between a still screen and moving graphics every 5 minutes.',
      idle: 'The screen stays on and nothing moves.',
      browsing:
        'The app opens and scrolls web pages that are stored in the app. It contacts no website, so the Wi-Fi or mobile connection is not tested.',
      video:
        'The app repeats a short silent clip. It is stored in the app, so nothing is streamed from the internet.',
      graphics:
        'The app draws and calculates without a break, so the iPhone gets warm. Do not cover it, and do not leave it alone.',
      charging: 'The screen stays on while the battery charges. Do not use the iPhone.',
    },
    neededTitle: 'Needed to start',
    power: {
      drain: { ready: 'Unplugged', fix: 'Unplug the charger' },
      charge: { ready: 'Charging', fix: 'Connect the charger' },
    },
    level: {
      drain: (level: number, lowest: number) =>
        level >= lowest ? `Battery at ${level}%` : `Battery at ${level}%. Charge to ${lowest}% or more`,
      charge: (level: number, highest: number) =>
        level <= highest
          ? `Battery at ${level}%`
          : `Battery at ${level}%. Start at ${highest}% or less, because charging slows down after 80%`,
    },
    adviceTitle: 'For a fair result',
    advice: {
      drain: [
        'Set brightness to the middle, and turn Auto-Brightness off',
        'Keep Low Power Mode off',
        'Leave Battspan open until the end',
        'Keep another phone for emergencies',
      ],
      charge: [
        'Use a charger and cable you trust',
        'Next time, use the same charger and cable to compare',
        'Keep the iPhone out of the sun, and off beds and cushions',
        'Leave Battspan open until the end',
      ],
    },
    lengthTitle: 'How long?',
    length: {
      drain:
        'Often 1 to 3 hours. The test ends by itself after the level has dropped three times, at 20%, or when you plug in.',
      charge:
        'Often 30 minutes to 1 hour. The test ends by itself when it has enough data, at 80%, or when you unplug.',
    },
    start: 'Start test',
    notReady: 'The Start button appears when both points are ready.',
  },
  run: {
    started: 'Started at',
    startLevel: (level: number) => `${level}% at the start`,
    elapsed: 'Time elapsed',
    changes: { drain: 'Level drops timed', charge: 'Level rises timed' },
    changesDetail: 'In one stretch, without a break',
    away: (time: string) =>
      `Not observed for ${time}. Measuring starts again after each break.`,
    keepOpen: 'Keep this screen open. It updates once a minute to use less battery.',
    warm: 'The iPhone gets warm',
    tooHot: 'If it feels too hot to hold, end the test. The load also stops when you leave this screen.',
    videoFailed: 'The video could not play, so this is not a Video test. End it and start again.',
    browserFailed: 'The web pages could not open, so this is not a Browsing test. End it and start again.',
    chargeEnd: 'It also needs 30 minutes between the first and last rise, or 80%.',
    end: 'End test early',
  },
  result: {
    drain: {
      rateTitle: 'Battery used',
      quality: {
        low: 'Rough result: only two level drops could be timed.',
        moderate: 'Three or more level drops were timed.',
      },
      noRateReason: (changes: number): string =>
        changes < 2
          ? 'The level did not drop often enough without a break. At least two drops are needed.'
          : 'The level dropped too quickly to time it. Run the test again.',
      meaning:
        'One result cannot tell. Repeat the test in a few weeks, on the same phone with the same settings, to see a change.',
      method:
        'We time the moments when the level drops, from the first drop to the last. The range covers timing errors only. iOS may also be wrong about the level itself. This method is new and has not been checked against measuring equipment.',
    },
    charge: {
      rateTitle: 'Battery charged',
      quality: {
        low: 'Rough result: only two level rises could be timed.',
        moderate: 'Three or more level rises were timed.',
      },
      noRateReason: (changes: number): string =>
        changes < 2
          ? 'The level did not rise often enough without a break. At least two rises are needed.'
          : 'The level rose too quickly to time it. Start the test at a lower level.',
      meaning:
        'This result says little about battery health. The speed depends mostly on the charger, the cable, heat and what the iPhone is doing. Compare only tests with the same charger and cable.',
      method:
        'We time the moments when the level rises, from the first rise to the last, below 80%. The range covers timing errors only. It is not the power of your charger in watts. This method is new and has not been checked against measuring equipment.',
    },
    noRate: 'No result',
    endedTitle: 'Why it ended',
    endReasons: {
      complete: 'The test had enough data.',
      lowBattery: 'The battery reached 20%.',
      pluggedIn: 'The charger was connected.',
      charged: 'The battery reached 80%. Above that, iPhones charge more slowly.',
      unplugged: 'The charger was disconnected.',
      stopped: 'You ended it.',
      interrupted: 'The app was closed or the iPhone was off.',
    },
    meaningTitle: 'Is this good or bad?',
    methodTitle: 'How it is calculated',
    remove: 'Delete this result',
  },
  interrupted: {
    title: 'Did your iPhone shut down?',
    stopped: (test: string) => `Your ${test} test stopped early.`,
    answer: 'Answer',
    lastReading: 'Last level read',
    reopened: 'App opened again',
    question: 'What happened?',
    causes: {
      shutdown: 'It switched off by itself',
      switchedOff: 'I switched it off',
      leftApp: 'I closed or left the app',
      unsure: 'I am not sure',
    },
    choose: 'Choose an answer to continue.',
    why: 'The app cannot see a shutdown, so only you can tell. Switching off with charge left can be a sign of a weak battery.',
    save: 'Save answer',
    discard: 'Discard this test',
    yourAnswer: 'Your answer',
    change: 'Change your answer',
    shutdownMeaning:
      'A weak battery, cold, or a software problem can cause this. If it happens again, have the battery tested.',
  },
  importFile: {
    title: 'Import Analytics file',
    subtitle: 'Do this in the iPhone Settings app, then come back.',
    steps: [
      'Tap Privacy & Security',
      'Tap Analytics & Improvements, then Analytics Data',
      'Open the newest file whose name starts with “Analytics-”',
      'Tap the share button, then Save to Files',
      'Come back here and choose that file',
    ],
    noFileTitle: 'No file in the list?',
    noFile:
      'Turn on Share iPhone Analytics on the Analytics & Improvements screen, and check again after a day or two. This setting also sends analytics to Apple. You can turn it off afterwards.',
    privateTitle: 'Is it private?',
    private:
      'Yes. Battspan reads the file on this iPhone and keeps only the date, iOS version and battery values. The file also holds personal details, so do not send it to others. On someone else’s iPhone, ask the owner first.',
    choose: 'Choose file',
    reading: 'Reading file…',
    errors: {
      noBattery: {
        title: 'No battery values found',
        body: 'Nothing was imported. Check that the name starts with “Analytics-”. If it does, try a file from another day.',
      },
      unreadable: {
        title: 'The file could not be read',
        body: 'Nothing was imported. The file may be damaged. Try one from another day.',
      },
    },
  },
  analytics: {
    title: 'Analytics file',
    recorded: (date: string) => `Recorded ${date}`,
    unknownDate: 'Date unknown',
    compareTitle: 'What if they differ?',
    compare:
      'It is worth checking, but it proves nothing. Possible reasons: the battery was recalibrated or replaced, Apple calculates its percentage differently, or the data was changed. Apple does not explain these values. Apple or an authorised repairer can test the battery.',
    values: 'Values in the file',
    notFound: 'Not found',
    unusable: 'Not usable',
    units: {
      percent: (value: number | string) => `${value}%`,
      capacity: (value: number | string) => `${value} mAh`,
      cycles: (value: number | string) => `${value} cycles`,
    },
    fields: {
      last_value_MaximumCapacityPercent: 'Maximum capacity',
      last_value_NominalChargeCapacity: 'Current capacity',
      last_value_NCCMax: 'Highest capacity recorded',
      last_value_NCCMin: 'Lowest capacity recorded',
      last_value_AppleRawMaxCapacity: 'Raw capacity',
      last_value_DesignCapacity: 'Design capacity',
      last_value_CycleCount: 'Cycle count',
    },
    limits:
      'The small names are the original names in the file. Apple does not publish their meaning, so ours is a careful reading, checked on one real file. If the battery’s own data was altered, this file can be wrong too.',
    remove: 'Remove this data',
  },
  gap: {
    title: 'Battery capacity',
    declared: 'Shown by the iPhone',
    estimated: 'Our estimate',
    range: ({ low, high }: { low: number; high: number }) => `${low}–${high}%`,
    about: (value: number) => `about ${value}%`,
    difference: 'Difference',
    points: (value: number) => (Math.abs(value) === 1 ? 'point' : 'points'),
    levels: {
      big: {
        title: 'Big difference',
        body: 'The battery may hold clearly less than the iPhone shows. Have it tested before you trust the percentage.',
      },
      some: { title: 'Some difference', body: 'Worth watching. Import another file in a few weeks.' },
      small: {
        title: 'The two figures are close',
        body: 'That alone does not prove the battery is good.',
      },
      higher: {
        title: 'Our estimate is higher',
        body: 'The highest capacity may not have been recorded. Trust our estimate less here.',
      },
    },
    note: 'Our estimate is the current capacity ÷ the highest this battery recorded. The range allows 5% for an uncertain original capacity. A difference proves nothing by itself. The 5% and the red limit of 10 points are our choices.',
  },
  compare: {
    title: 'Compare two files',
    choose: 'Compare the newest file with',
    days: (days: number) => (days === 1 ? '1 day apart' : `${days} days apart`),
    change: (change: number, unit: string) =>
      change === 0 ? 'No change' : `${signed(change)} ${unit}`.trim(),
    cyclesTitle: 'The cycle count went down',
    cycles:
      'It should only go up. Possible reasons: the battery was replaced, the files come from two iPhones, or iOS now counts differently. Check the repair history.',
    iosChanged: (before: string, after: string) =>
      `iOS changed from ${before} to ${after}. That alone can change these values.`,
    note: 'Compare files from the same iPhone only. Small ups and downs are normal, because the battery recalibrates. Two files do not show a trend.',
  },
  report: {
    title: 'Battery report',
    see: 'See the report',
    intro: 'Your results, how they were calculated, and what they cannot say.',
    share: 'Save or share PDF',
    making: 'Making the PDF…',
    failed: 'The PDF could not be made. Try again.',
    keep: 'Keep in history',
    kept: 'Kept in history',
    history: 'Report history',
    keptNote: 'Kept on this iPhone exactly as it was. It does not change when your data or the app changes.',
    noEstimate: 'Without estimate',
    remove: 'Remove from history',
    methods: (list: string) => `Calculation versions: ${list}`,
    privacy:
      'The PDF holds the results on this page and nothing else: no name and no serial number. It goes only where you send it.',
    status: {
      investigate: {
        title: 'Needs further investigation',
        body: 'Some battery values do not match each other. The app cannot say why.',
      },
      attention: {
        title: 'Needs attention',
        body: 'The battery may hold a little less than the iPhone shows. That can be normal.',
      },
      normal: {
        title: 'Nothing to check found',
        body: 'The values we have agree with each other. That does not prove the battery is good.',
      },
      insufficient: {
        title: 'Insufficient data',
        body: 'There is not enough to judge the battery. This does not mean there is a problem.',
      },
    },
    shutdown: {
      title: 'Shutdowns you reported',
      body: 'You reported that the iPhone switched off by itself. That can be a sign of a weak battery.',
      confidence: 'Confidence: low. This rests on your answer. The app cannot see a shutdown or its cause.',
      note: 'The level is the last one read before the shutdown. It may have been lower when the iPhone switched off.',
      next: [
        'If it switches off again, note the battery level and ask Apple or an authorised repairer to test it',
      ],
    },
    confidence: {
      low: 'Confidence: low. Apple does not publish the meaning of these values, and our method has not been validated.',
      notAssessable: 'Confidence: not assessable.',
    },
    noCapacity: 'No estimate: it needs an Analytics file with the capacity values.',
    changes: (from: string, to: string) => `Changes from ${from} to ${to}`,
    away: (time: string) => `Not observed for ${time}.`,
    unknownTitle: 'What this report cannot tell',
    unknown: [
      'Whether the battery is genuine or has been replaced',
      'Whether its data was changed',
      'Its true capacity, which needs laboratory equipment',
      'Whether it can still deliver enough power under load',
    ],
    noTest: 'How fast it drains, because no battery test was finished',
    nextTitle: 'What to do next',
    next: {
      investigate: [
        'Ask Apple or an authorised repairer to test the battery',
        'Check the repair history: Settings > General > About',
        'If you are buying this iPhone, do not rely on the percentage',
        'Import another file in a week or two, to see if the difference stays',
      ],
      attention: [
        'Import another file in a few weeks',
        'Run a battery test, and repeat it later with the same settings',
      ],
      normal: [
        'If the battery seems weak, have it tested anyway',
        'Import another file in a few months',
      ],
      insufficient: [
        'Import a recent Analytics file',
        'Run a Mixed use test',
        'Do not decide on a purchase from this report',
      ],
    },
    methodTitle: 'How we got these results',
    shareFormula: 'Our estimate = current capacity ÷ highest capacity recorded × 100',
    proofTitle: 'Can this prove manipulation?',
    proof:
      'No. The app reads what the battery reports. If that data was altered, this report can be wrong too. A difference can also have ordinary causes, such as recalibration or a new battery.',
    madeOn: (model: string, version: string) =>
      `Made with Battspan ${version} on this device: ${model}. Method and sources: github.com/KRusselAlex/battspan`,
    otherPhone:
      'An Analytics file does not name its iPhone. Check that the file comes from the iPhone you are judging. Battery tests always describe the device above.',
  },
  reports: {
    files: 'Imported files',
    importBody: 'Read cycle count and capacity from a file your iPhone makes.',
    second: 'Import a second file from another day to see what changed.',
    title: 'No reports yet',
    body: 'A report needs an Analytics file or a finished battery test.',
  },
  settings: {
    language: 'Language',
    help: 'Help',
    buyerGuide: 'Buying a used iPhone',
    tips: 'Battery tips',
    privacyAndAbout: 'Privacy and about',
    privacy: 'Privacy',
    disclaimer: 'Disclaimer',
    about: 'About',
  },
  language: { title: 'Language', system: 'Same as iPhone', en: 'English', fr: 'Français' },
  buyer: {
    title: 'Buying a used iPhone',
    intro: 'Check the phone yourself, before you pay.',
    rulesTitle: 'Two rules',
    rules: [
      {
        title: 'Never rely on the seller’s word alone',
        body: 'Even an honest seller may not know the phone’s history. Ask to see every check on the phone itself.',
      },
      {
        title: 'Never rely on the battery percentage alone',
        body: 'Repair tools are sold that can change the battery health and cycle count, even back to 100%.',
      },
    ],
    checksTitle: 'What to check, in this order',
    checksHint: 'Tap a line when it is done.',
    checks: [
      {
        title: 'Look at the parts history',
        where: 'Settings > General > About',
        body: 'Look for “Parts and Service History”. “Unknown” next to Battery means it is not genuine or not working as expected. “Used” means it came from another iPhone. If you see no history, that does not prove nothing was replaced.',
      },
      {
        title: 'Open the battery screen',
        where: 'Settings > Battery > Battery Health',
        body: 'Read any message, not just the percentage. “Unable to verify” is a warning. On iPhone 15 and later, also note the cycle count, manufacture date and first use.',
      },
      {
        title: 'Ask if it makes sense',
        where: null,
        body: 'An old iPhone showing close to 100% needs an explanation. The battery may have been replaced properly: ask for the invoice. No explanation is a reason to be careful.',
      },
      {
        title: 'Use it unplugged',
        where: null,
        body: 'Note the percentage, then film, play a video and make a call while you do the other checks. A sudden drop or a shutdown is a warning.',
      },
      {
        title: 'Check the network lock',
        where: 'Settings > General > About',
        body: '“No SIM restrictions” means it works with any network. A network name means it is tied to that one.',
      },
      {
        title: 'Last: have it erased in front of you',
        where: null,
        body: 'After erasing, the “Hello” screen must appear, and setup must not ask for the previous owner’s account.',
      },
    ],
    stopTitle: 'Do not buy if',
    stops: [
      'The screen says “iPhone Locked to Owner”',
      'The seller refuses these checks',
      'The screen is lifting, or the phone is swollen or very hot',
    ],
    limitsTitle: 'What this app can and cannot do',
    limits:
      'Future versions will compare several sources and point out what does not match. But if the battery’s own data was changed, every app that reads it can be fooled, including this one. No app can prove a battery is genuine.',
    safest:
      'The safest check is an inspection by Apple or an authorised repairer before you pay.',
    sourcesTitle: 'Sources',
    sources: [
      {
        kind: 'Apple',
        title: 'If you want to buy a preowned iPhone',
        url: 'https://support.apple.com/en-us/104999',
      },
      {
        kind: 'Apple',
        title: 'iPhone Parts and Service History',
        url: 'https://support.apple.com/en-us/102658',
      },
      {
        kind: 'Apple',
        title: 'iPhone battery and performance',
        url: 'https://support.apple.com/en-us/101575',
      },
      {
        kind: 'Apple',
        title: 'Activation Lock for iPhone and iPad',
        url: 'https://support.apple.com/en-us/108794',
      },
      {
        kind: 'News report, not confirmed by Apple',
        title: 'Tools that reset battery health (VietNamNet, 2019)',
        url: 'https://vietnamnet.vn/en/device-turning-old-iphones-into-new-ones-available-in-vietnam-545547.html',
      },
    ],
  },
  about: {
    title: 'About',
    author: 'Created by',
    contact: 'Contact by email',
    github: 'GitHub',
    source: 'Source code',
    licence: 'Open source, MIT licence',
    version: 'Version',
    device: 'Device',
    system: 'System',
    host: 'Running in',
    hosts: {
      'expo-go': 'Expo Go',
      'own-build': 'Installed app',
      browser: 'Web browser',
    },
    notReported: 'Not reported',
    independent:
      'An independent app, not affiliated with or endorsed by Apple Inc. iPhone is a trademark of Apple Inc.',
  },
  privacy: {
    title: 'Privacy',
    points: [
      'No account, adverts or tracking',
      'The app stores only your settings and your battery data, on this iPhone',
      'It sends nothing to the author',
      'You can delete everything in Settings',
    ],
    backup: 'iPhone backups may include this data.',
    links: 'Links open in your browser. The sites you visit have their own privacy rules.',
    draft: 'Draft: a full privacy policy will be published before release.',
  },
  disclaimer: {
    title: 'Disclaimer',
    items: [
      {
        title: 'Results are estimates',
        body: 'They depend on the data available, and can be wrong or incomplete.',
      },
      {
        title: 'An anomaly is not proof',
        body: 'It does not show that a battery or its information was manipulated. Do not rely on a result alone to accuse a seller, refuse a refund or make a purchase.',
      },
      {
        title: 'Detection is not guaranteed',
        body: 'The app cannot promise to find a defective, replaced or altered battery. It does not replace an inspection by Apple or a qualified technician.',
      },
      {
        title: 'Tests drain your iPhone',
        body: 'Save your work, and do not run one when you may need the phone for an emergency call.',
      },
    ],
    dangerTitle: 'Swollen, very hot, smoking or leaking?',
    dangerBody: 'Stop using and charging it. Do not run a test. Contact Apple or a technician.',
  },
};

export type Translations = typeof en;
