/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Solid IPTV | Getting Started Guide',
    metaDescription: 'Solid IPTV getting started: pick a plan, get an Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K, with 24/7 WhatsApp help.',
    intro: 'All you need for day one, from picking a plan to your first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already typed, so all that is left is pressing send.',
          'A team member answers, confirms the price and the payment method, then switches on your line. This website never takes payment itself.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will receive',
        body: [
          'You receive one of three login types: **Xtream Codes** (server address, username and password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes fits most modern players because it brings in the groups, the guide and the VOD library together. An M3U link opens in nearly any player, VLC included. A MAG portal is meant only for MAG boxes and is tied to the MAC address of the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Solid IPTV streams inside third-party player apps. The best one varies by device, so the team recommends a player that works well on your model today.',
          'Install it, then follow the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as we sent them. Logins are case-sensitive and a trailing space triggers an error. The first sync downloads the channel list and the guide, which may take a minute or two.',
          'After that, star the channels you watch most so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with your answers ready to send.',
          'The team sends trial access in the chat. You pay nothing and only pick a plan if you are happy. The [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Solid IPTV | IPTV Troubleshooting',
    metaDescription: 'Solid IPTV troubleshooting: fast fixes for buffering, a refused login, an empty EPG, a dead channel or a crashing app, backed by 24/7 WhatsApp help.',
    intro: 'Fast fixes for the problems we meet most. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause downloads, game updates and any other streams in the house.',
          'Check that you stay within the screens on your plan, because a phone or second TV left playing also counts. The [buffering guide](/blog/fix-iptv-buffering/) walks through each step in detail.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Type the details again by hand. Look out for capitals, zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data frequently lands a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'A few players load the guide only through an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel does not play',
        body: [
          'Open two or three other channels. If they work, only that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick a full stick is the usual cause.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Solid IPTV | Billing & Refund Help',
    metaDescription: 'Solid IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans do not renew on their own because this site keeps no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Want one more screen? Send your current plan details through the [contact page](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can request a refund. The conditions are set out in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
