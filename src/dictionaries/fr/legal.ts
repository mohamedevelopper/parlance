// Projets de textes juridiques, rédigés à partir de ce que font réellement le site et l’application.
// Doivent être relus par un juriste qualifié avant publication.
// Les variables {publisher}, {address}, {email}, {domain} sont renseignées depuis src/config/site.ts.
export const legal = {
  privacy: {
    meta: { title: 'Politique de confidentialité', description: 'Comment le site PARLANCE et l’application PARLANCE Français traitent vos données.' },
    title: 'Politique de confidentialité',
    intro: 'La présente politique couvre le site {domain} et l’application mobile PARLANCE Français. Éditeur : {publisher}, {address}. Contact : {email}.',
    sections: [
      {
        title: '1. En bref',
        body: [
          'L’application PARLANCE Français fonctionne sans compte. Votre prénom (facultatif), vos résultats, votre progression et vos enregistrements vocaux restent sur votre appareil ; nous ne les recevons jamais.',
          'L’application gratuite affiche des publicités Google AdMob, qui traite certaines données de l’appareil, décrites à la section 4.',
          'Le site ne collecte que ce que vous nous envoyez (formulaire de contact, notification de lancement) et, si vous l’acceptez, des données Google Analytics.',
        ],
      },
      {
        title: '2. Le site',
        body: [
          'Hébergement : le site est hébergé par Vercel Inc. Comme tout serveur web, il traite des données techniques (adresse IP, navigateur, pages demandées, heure) pour afficher les pages et se protéger contre les abus. Ces données sont conservées dans des journaux serveur de courte durée.',
          'Formulaire de contact : nous recevons par e-mail votre nom, votre adresse e-mail, l’objet, la catégorie et votre message, afin de vous répondre. Nous les conservons uniquement le temps nécessaire au traitement de votre demande et à son éventuel suivi, et au plus 3 ans après notre dernier échange. Ils ne sont pas stockés dans une base de données du site.',
          'Notification de lancement : si vous demandez à être prévenu, nous recevons votre adresse e-mail et l’application choisie, les utilisons une seule fois pour annoncer la sortie, puis les supprimons.',
          'Lutte contre les abus : pour limiter le spam, votre adresse IP est conservée en mémoire pendant quelques minutes afin de compter les envois récents. Elle n’est pas enregistrée.',
          'Préférences : votre choix de thème et votre choix de consentement à la mesure d’audience sont enregistrés dans votre navigateur (stockage local) et ne nous sont pas transmis.',
          'Les polices de caractères sont servies depuis notre propre serveur ; le site ne charge aucune police auprès de tiers.',
        ],
      },
      {
        title: '3. Fonctions vocales du site',
        body: [
          'Certaines ressources gratuites peuvent lire du texte à voix haute grâce aux voix intégrées de votre navigateur. Selon votre navigateur et la voix choisie, le texte peut être traité par le service en ligne de l’éditeur du navigateur (par exemple Google pour certaines voix de Chrome).',
          'Les exercices de prononciation peuvent utiliser la reconnaissance vocale de votre navigateur, uniquement lorsque vous appuyez sur le bouton du microphone et seulement si votre navigateur la prend en charge. Dans certains navigateurs (par exemple Chrome), l’audio est envoyé aux serveurs de l’éditeur du navigateur pour être reconnu. Nous ne recevons ni ne conservons jamais votre voix. Une alternative écrite est toujours proposée.',
        ],
      },
      {
        title: '4. L’application PARLANCE Français',
        body: [
          'Données stockées sur l’appareil : le prénom (facultatif), la progression, les résultats, les cartes de révision, les statistiques de verbes, les réglages et les enregistrements vocaux sont stockés uniquement dans le stockage local de l’application sur votre appareil. Vous pouvez les supprimer dans l’application (Réglages → Effacer ma progression) ou en la désinstallant.',
          'Microphone : utilisé uniquement lorsque vous appuyez sur Enregistrer. Les enregistrements ne sont pas envoyés.',
          'Publicité : les annonces sont fournies par Google (Google Ireland Limited / Google LLC) via le SDK Google Mobile Ads, qui peut collecter des identifiants de l’appareil (identifiant publicitaire Android, ou IDFA sur iOS si vous l’autorisez), l’adresse IP et la localisation approximative, des informations sur l’appareil, les interactions avec les annonces et des données de diagnostic, afin d’afficher et de mesurer les annonces et de prévenir la fraude.',
          'Vos choix : dans l’Espace économique européen, au Royaume-Uni et en Suisse, le formulaire de consentement de Google s’affiche au premier lancement et peut être modifié ensuite dans Réglages → Publicité. Sur iPhone, l’application demande l’autorisation de suivi ; si vous refusez, l’IDFA n’est pas utilisé. Sur Android, vous pouvez réinitialiser ou supprimer votre identifiant publicitaire dans les paramètres de l’appareil. Les annonces sont limitées à des contenus adaptés à un public général.',
          'Pour en savoir plus : https://policies.google.com/technologies/partner-sites',
        ],
      },
      {
        title: '5. Mesure d’audience',
        body: [
          'S’il est activé, Google Analytics 4 n’est chargé qu’après votre acceptation des cookies de mesure d’audience dans le bandeau. Il mesure les pages consultées et des événements comme les clics sur les boutons de téléchargement ou l’achèvement de la démo. Nous n’envoyons jamais à l’outil de mesure les réponses que vous saisissez, vos réponses orales ni vos enregistrements. Vous pouvez retirer votre consentement à tout moment depuis la page Politique de cookies.',
          'S’il est activé, Vercel Web Analytics mesure les pages vues sans cookies et sans vous identifier.',
        ],
      },
      {
        title: '6. Bases légales (RGPD)',
        body: [
          'Réponse à vos messages et envoi d’une notification demandée : votre demande (mesures précontractuelles) et notre intérêt légitime à vous répondre.',
          'Cookies de mesure d’audience et publicités personnalisées : votre consentement.',
          'Sécurité, lutte contre les abus et publicités non personnalisées : notre intérêt légitime à exploiter et financer un service gratuit.',
        ],
      },
      {
        title: '7. Enfants',
        body: ['L’application est destinée aux apprenants âgés de 13 ans et plus. Nous ne collectons pas sciemment de données concernant des enfants de moins de 13 ans.'],
      },
      {
        title: '8. Vos droits',
        body: [
          'Vous disposez d’un droit d’accès, de rectification et d’effacement de vos données, d’un droit d’opposition, d’un droit à la limitation du traitement, d’un droit à la portabilité et du droit de retirer votre consentement. Écrivez à {email}. Vous pouvez également introduire une réclamation auprès de votre autorité de protection des données (en France, la CNIL).',
          'Transferts : Vercel et Google peuvent traiter des données en dehors de votre pays, notamment aux États-Unis, dans le cadre des garanties qu’ils proposent (comme le Data Privacy Framework UE–États-Unis ou les clauses contractuelles types).',
        ],
      },
      {
        title: '9. Modifications',
        body: ['Toute modification sera publiée sur cette page avec une nouvelle date.'],
      },
    ],
  },
  terms: {
    meta: { title: 'Conditions d’utilisation', description: 'Conditions d’utilisation du site et des applications PARLANCE.' },
    title: 'Conditions d’utilisation',
    intro: 'Les présentes conditions s’appliquent au site {domain} et aux applications PARLANCE. Éditeur : {publisher}, {address}. Contact : {email}.',
    sections: [
      { title: '1. Le service', body: ['PARLANCE propose des contenus d’apprentissage des langues : leçons, exercices, tableaux de conjugaison, articles et outils en ligne gratuits. Le site et les ressources gratuites sont proposés gratuitement, sans compte.'] },
      { title: '2. Contenus pédagogiques', body: ['Nous veillons à l’exactitude des contenus, mais ils peuvent comporter des erreurs. PARLANCE ne délivre aucun diplôme, et terminer un niveau n’équivaut pas à un examen officiel (DELF, DALF, IELTS, TOEFL ou autres).', 'La correction automatique compare votre réponse à des réponses modèles et à des règles simples. Elle peut accepter une réponse fausse ou refuser une réponse juste.'] },
      { title: '3. Utilisation acceptable', body: ['N’utilisez pas le site de manière abusive : aucune tentative de le perturber, de le surcharger ou de contourner sa sécurité, aucun envoi automatisé en masse via les formulaires et aucun contenu illicite dans les messages.'] },
      { title: '4. Propriété intellectuelle', body: ['Le nom PARLANCE, les logos, les textes, les exercices, les articles et le design sont protégés. Vous pouvez les utiliser pour votre apprentissage personnel. Toute autre reproduction nécessite notre autorisation écrite.'] },
      { title: '5. Applications et stores', body: ['Lorsque les applications seront publiées, leur téléchargement sera également soumis aux conditions de Google Play ou de l’App Store. Les applications gratuites affichent des publicités.'] },
      { title: '6. Disponibilité et responsabilité', body: ['Nous pouvons modifier, suspendre ou arrêter le site ou les applications à tout moment. Dans les limites autorisées par la loi, nous ne sommes pas responsables des dommages indirects résultant de leur utilisation. Rien dans les présentes conditions ne limite vos droits en tant que consommateur.'] },
      { title: '7. Liens', body: ['Les liens externes sont fournis pour votre commodité. Nous ne sommes pas responsables du contenu des autres sites.'] },
      { title: '8. Droit applicable', body: ['Les présentes conditions sont régies par le droit de [pays — à compléter]. Les litiges sont soumis aux tribunaux compétents, sous réserve des règles impératives de protection des consommateurs.'] },
      { title: '9. Modifications', body: ['Nous pouvons mettre à jour ces conditions. La date indiquée en haut de cette page correspond à la dernière version.'] },
    ],
  },
  cookies: {
    meta: { title: 'Politique de cookies', description: 'Les cookies et le stockage navigateur utilisés par le site PARLANCE, et comment modifier votre choix.' },
    title: 'Politique de cookies',
    intro: 'Le site PARLANCE utilise le moins de stockage possible. En voici la liste complète.',
    tableHead: { name: 'Nom', purpose: 'Finalité', type: 'Type', duration: 'Durée' },
    rows: [
      { name: 'parlance-theme', purpose: 'Mémorise le thème clair, sombre ou système', type: 'Stockage local (nécessaire)', duration: 'Jusqu’à ce que vous l’effaciez' },
      { name: 'parlance-consent', purpose: 'Mémorise votre choix concernant la mesure d’audience', type: 'Stockage local (nécessaire)', duration: 'Jusqu’à ce que vous l’effaciez' },
      { name: '_ga, _ga_*', purpose: 'Mesure d’audience Google Analytics 4 — uniquement si elle est activée et seulement après votre acceptation', type: 'Cookie (mesure d’audience, consentement requis)', duration: 'Jusqu’à 13 mois' },
    ],
    notes: [
      'Le stockage nécessaire ne requiert pas de consentement et ne nous est jamais transmis.',
      'Vercel Web Analytics, s’il est activé, n’utilise pas de cookies.',
      'L’application mobile n’utilise pas de cookies web. Ses choix publicitaires sont décrits dans la Politique de confidentialité.',
    ],
    manageTitle: 'Modifier votre choix',
    manageText: 'Votre choix actuel concernant la mesure d’audience :',
    current: { granted: 'accepté', denied: 'refusé', unset: 'pas encore choisi' },
    reset: 'Modifier mon choix',
    disabled: 'La mesure d’audience n’est pas activée sur ce site : aucun cookie de mesure d’audience n’est donc jamais déposé.',
  },
};
