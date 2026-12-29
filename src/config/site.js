/**
 * Solid IPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'Solid IPTV',
  shortName: 'Solid IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['SolidIPTV', 'Solid TV', 'solid iptv', 'Solid IPTV subscription', 'solidiptv.top'],
  contentUpdated: '2026-12-28',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.solidiptv.top',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'A dependable IPTV service for live TV, sport and films.',
  description:
    'Solid IPTV is a dependable 4K IPTV subscription for viewers in the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD titles, an EPG guide, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/solidiptv-share.png',
  themeColor: '#1a1d20',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'Solid IPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, can you tell me more about your IPTV plans?`,
  header: `Hello ${B}, I have a question before I order.`,
  support: `Hello ${B}, I need a hand with my setup.`,
  help: (topic) => `Hello ${B}, I read "${topic}" in the support centre but the problem is still there.`,
  installation: (device) => `Hello ${B}, can you guide me through installing on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What are the next steps?`,
  channels: `Hello ${B}, could you confirm that the channels I watch are in your line-up?`,
  category: (name) => `Hello ${B}, I want to know more about your ${name} section.`,
  freeTrial: `Hello ${B}, I would like a free trial, please.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, please send me details about the reseller program.`,
  resellerDemo: `Hello ${B}, could I see the reseller panel before buying credits?`,
  footer: `Hello ${B}, I have a question for your team.`,
};
