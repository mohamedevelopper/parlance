// Legal page drafts, written from what the website and the app actually do.
// Must be reviewed by a qualified legal professional before publication.
// Placeholders {publisher}, {address}, {email}, {domain} are filled from src/config/site.ts.
export const legal = {
  privacy: {
    meta: { title: 'Privacy Policy', description: 'How the PARLANCE website and the PARLANCE Français app handle your data.' },
    title: 'Privacy Policy',
    intro: 'This policy covers the website {domain} and the mobile app PARLANCE Français. Publisher: {publisher}, {address}. Contact: {email}.',
    sections: [
      {
        title: '1. Summary',
        body: [
          'The PARLANCE Français app works without an account. Your name (optional), results, progress and voice recordings stay on your device; we never receive them.',
          'The free app shows ads from Google AdMob, which processes some device data, described in section 4.',
          'The website collects only what you send us (contact form, launch notification) and, if you accept, Google Analytics data.',
        ],
      },
      {
        title: '2. The website',
        body: [
          'Hosting: the website is hosted by Vercel Inc. Like any web server, it processes technical data (IP address, browser, pages requested, time) to deliver pages and protect against abuse. This data is kept in short-lived server logs.',
          'Contact form: we receive your name, email address, subject, category and message, by email, to answer you. We keep them only as long as needed to handle your request and any follow-up, and no longer than 3 years after our last exchange. They are not stored in a website database.',
          'Launch notification: if you ask to be notified, we receive your email address and the app you chose, use it once to announce the release, then delete it.',
          'Anti-abuse: to limit spam, your IP address is held in memory for a few minutes to count recent submissions. It is not stored.',
          'Preferences: your theme choice and your analytics consent choice are stored in your browser (local storage), not sent to us.',
          'Fonts are served from our own server; the site does not load fonts from third parties.',
        ],
      },
      {
        title: '3. Speech features on the website',
        body: [
          'Some free resources can read text aloud using your browser’s built-in voices. Depending on your browser and the voice selected, the text may be processed by the browser vendor’s online service (for example Google for some Chrome voices).',
          'Pronunciation practice can use your browser’s speech recognition, only when you press the microphone button and only if your browser supports it. In some browsers (for example Chrome), the audio is sent to the browser vendor’s servers for recognition. We never receive or store your voice. A written alternative is always available.',
        ],
      },
      {
        title: '4. The PARLANCE Français app',
        body: [
          'On-device data: optional first name, progress, results, review cards, verb statistics, settings and voice recordings are stored only in the app’s local storage on your device. You can delete them in the app (Réglages → Effacer ma progression) or by uninstalling it.',
          'Microphone: used only when you press Record. Recordings are not uploaded.',
          'Advertising: ads are provided by Google (Google Ireland Limited / Google LLC) through the Google Mobile Ads SDK, which may collect device identifiers (Android advertising ID or iOS IDFA if you allow it), IP address and approximate location, device information, ad interactions and diagnostics, to show and measure ads and prevent fraud.',
          'Your choices: in the European Economic Area, the UK and Switzerland, Google’s consent form appears at first launch and can be changed later in Réglages → Publicité. On iPhone, the app asks for tracking permission; if you refuse, the IDFA is not used. On Android you can reset or delete your advertising ID in the device settings. Ads are limited to content suitable for a general audience.',
          'More information: https://policies.google.com/technologies/partner-sites',
        ],
      },
      {
        title: '5. Analytics',
        body: [
          'If enabled, Google Analytics 4 is loaded only after you accept analytics cookies in the banner. It measures pages visited and events such as download-button clicks and demo completion. We never send answers you type, spoken answers or recordings to analytics. You can withdraw consent at any time from the Cookie Policy page.',
          'If enabled, Vercel Web Analytics measures page views without cookies and without identifying you.',
        ],
      },
      {
        title: '6. Legal bases (GDPR)',
        body: [
          'Answering your messages and sending a requested notification: your request (pre-contractual steps) and our legitimate interest in replying.',
          'Analytics cookies and personalised ads: your consent.',
          'Security, anti-abuse and non-personalised ads: our legitimate interest in running and financing a free service.',
        ],
      },
      {
        title: '7. Children',
        body: ['The app is intended for learners aged 13 and over. We do not knowingly collect data from children under 13.'],
      },
      {
        title: '8. Your rights',
        body: [
          'You have the right to access, correct and delete your data, to object to processing, to restrict it, to data portability and to withdraw consent. Write to {email}. You may also complain to your data protection authority (in France, the CNIL).',
          'Transfers: Vercel and Google may process data outside your country, including in the United States, under the safeguards they provide (such as the EU–US Data Privacy Framework or standard contractual clauses).',
        ],
      },
      {
        title: '9. Changes',
        body: ['We will publish any change on this page with a new date.'],
      },
    ],
  },
  terms: {
    meta: { title: 'Terms of Use', description: 'Terms for using the PARLANCE website and apps.' },
    title: 'Terms of Use',
    intro: 'These terms apply to the website {domain} and to the PARLANCE apps. Publisher: {publisher}, {address}. Contact: {email}.',
    sections: [
      { title: '1. The service', body: ['PARLANCE provides language-learning content: lessons, exercises, verb tables, articles and free online tools. The website and the free resources are offered free of charge, without an account.'] },
      { title: '2. Educational content', body: ['We take care to make the content accurate, but it may contain errors. PARLANCE does not issue qualifications, and completing a level is not equivalent to an official exam (DELF, DALF, IELTS, TOEFL or others).', 'Automatic correction compares your answer with model answers and simple rules. It can accept a wrong answer or refuse a correct one.'] },
      { title: '3. Acceptable use', body: ['Do not misuse the website: no attempts to break, overload or bypass its security, no automated mass submissions through forms, and no unlawful content in messages.'] },
      { title: '4. Intellectual property', body: ['The PARLANCE name, logos, texts, exercises, articles and design are protected. You may use them for your personal learning. Any other reproduction requires our written permission.'] },
      { title: '5. Apps and stores', body: ['When the apps are published, downloading them is also subject to the terms of Google Play or the App Store. The free apps display ads.'] },
      { title: '6. Availability and liability', body: ['We may change, suspend or stop the website or the apps at any time. To the extent permitted by law, we are not liable for indirect damage arising from their use. Nothing in these terms limits your rights as a consumer.'] },
      { title: '7. Links', body: ['External links are provided for convenience. We are not responsible for the content of other websites.'] },
      { title: '8. Governing law', body: ['These terms are governed by the law of [country — to be completed]. Disputes are submitted to the competent courts, subject to mandatory consumer protection rules.'] },
      { title: '9. Changes', body: ['We may update these terms. The date at the top of this page shows the latest version.'] },
    ],
  },
  cookies: {
    meta: { title: 'Cookie Policy', description: 'Which cookies and browser storage the PARLANCE website uses, and how to change your choice.' },
    title: 'Cookie Policy',
    intro: 'The PARLANCE website uses as little storage as possible. Here is the complete list.',
    tableHead: { name: 'Name', purpose: 'Purpose', type: 'Type', duration: 'Duration' },
    rows: [
      { name: 'parlance-theme', purpose: 'Remembers light, dark or system theme', type: 'Local storage (necessary)', duration: 'Until you clear it' },
      { name: 'parlance-consent', purpose: 'Remembers your analytics choice', type: 'Local storage (necessary)', duration: 'Until you clear it' },
      { name: '_ga, _ga_*', purpose: 'Google Analytics 4 audience measurement — only if enabled and only after you accept', type: 'Cookie (analytics, consent required)', duration: 'Up to 13 months' },
    ],
    notes: [
      'Necessary storage does not require consent and is never sent to us.',
      'Vercel Web Analytics, if enabled, does not use cookies.',
      'The mobile app does not use web cookies. Its advertising choices are described in the Privacy Policy.',
    ],
    manageTitle: 'Change your choice',
    manageText: 'Your current analytics choice:',
    current: { granted: 'accepted', denied: 'declined', unset: 'not chosen yet' },
    reset: 'Change my choice',
    disabled: 'Analytics is not enabled on this website, so no analytics cookie is ever set.',
  },
};
