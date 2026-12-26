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
  dashboard: {
    status: 'Insufficient data',
    title: 'No diagnosis yet',
    body: 'This early version cannot analyse a battery yet. The buyer guide is ready to use.',
    estimated: 'Estimated health',
    reported: 'Reported health',
    cycles: 'Cycle count',
    needsFile: 'Needs an Analytics file',
    fromSettings: 'Shown in iPhone Settings',
  },
  buyerCard: {
    title: 'Buying a used iPhone?',
    body: 'Don’t rely on the seller’s word or on the battery percentage. The percentage can be boosted.',
    button: 'See what to check',
  },
  monitoring: {
    title: 'Nothing recorded yet',
    body: 'The app will note your battery level when iOS allows it. There will always be gaps, and the app will show them.',
  },
  tests: {
    intro: 'Each test will drain the battery in a known way and record what happens.',
    items: [
      { name: 'Mixed use', detail: 'Best first test' },
      { name: 'Video playback', detail: 'Drain under a steady load' },
      { name: 'Browsing', detail: 'Drain while pages load' },
      { name: 'Graphics and CPU', detail: 'Heavy load, gets warm' },
      { name: 'Idle', detail: 'Drain with the screen on, doing nothing' },
      { name: 'Charging', detail: 'Needs a charger' },
    ],
  },
  reports: {
    title: 'No reports yet',
    body: 'A report will bring your evidence together with a status, a confidence level and its limits.',
  },
  settings: {
    language: 'Language',
    help: 'Help',
    buyerGuide: 'Buying a used iPhone',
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
      'This version stores only your language choice, on this iPhone',
      'It sends nothing to the author',
    ],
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
