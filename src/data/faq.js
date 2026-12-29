export const faqCategories = [
  {
    id: 'basics',
    title: 'About Solid IPTV',
    items: [
      { q: 'What exactly is Solid IPTV?', a: 'Solid IPTV is a subscription for television over the internet: live channels plus a VOD library, streamed through your broadband line with no dish or cable box. You put a player app on your TV, stick, phone or computer, type one login and the line-up appears. Every common device has its own [install guide](/installation/).' },
      { q: 'Is it Solid IPTV, SolidIPTV or Solid TV?', a: 'They all mean the same service. The name is written Solid IPTV, and people also search for SolidIPTV, solid iptv or Solid TV. Any of those spellings will bring you to this website.' },
      { q: 'What is included in a subscription?', a: 'Each plan gives you 50,000+ live channels and 200,000+ VOD movies and series, organised by country and category, in 4K and Full HD with an EPG guide. The [channels page](/channels/) explains how the line-up is laid out.' },
      { q: 'Do I still need a dish, an aerial or a cable box?', a: 'No. The service travels only over your internet connection. What you need is a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV before you pay.' },
      { q: 'Which regions is the service made for?', a: 'Households in the USA, Canada and Europe, with channels from all over the world in the line-up. Planning to watch from another country? [Ask the team](/contact/) first for a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long does a plan last?', a: 'Plans run for 3, 6 or 12 months and come with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total next to its monthly cost.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You can install the app on as many devices as you want; your plan sets how many can play together.' },
      { q: 'Is one 2-screen plan cheaper than two 1-screen plans?', a: 'Yes, by 10% for the same length, so sharing a subscription at home is good value.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Message the team](/contact/) with your plan details and they will explain how to add a screen or renew.' },
      { q: 'Will my plan renew on its own?', a: 'No. This website stores no card details, so nothing renews automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team names a player that runs well on your model, and the [login help](/support/getting-started/#login-details) shows what each app type needs.' },
      { q: 'Does it work when I am away from home?', a: 'Yes. The login works on any internet connection, provided you stay inside the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How will I receive my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is installation hard?', a: 'It is not. Install a player, enter your details and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Does it include a TV guide?', a: 'Yes. The EPG is part of the service and shows up in apps that support it. If it looks empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your selection from the [pricing page or order form](/order/). The team confirms the payment options and switches on your line inside the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault keeps you from watching and the team cannot fix it within 5 days of purchase, you can request a refund. The terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K, and use a cable rather than Wi-Fi if you can. The [buffering guide](/blog/fix-iptv-buffering/) covers each check.' },
      { q: 'A single channel will not play. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. It needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What is worth testing?', a: 'The live channels you actually watch, the TV guide and the picture on your own device and connection. Put your must-have channels in the form, and read the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial finishes?', a: 'You are not charged. If you like it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get access to the panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. The Solid IPTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [install guides](/installation/).' },
];
