import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-28';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Solid IPTV”, “we”, “us”)` : 'Solid IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Solid IPTV | Terms of Service for Subscribers',
    metaDescription: 'Solid IPTV terms of service: how orders and activation work, screen limits, household use, refunds and support, written plainly before you subscribe.',
    description: 'The conditions that apply when you browse this website or buy a Solid IPTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover everybody who visits ${domain} and every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we provide', p: ['Solid IPTV provides access to an internet television service. Once an order is confirmed we send login details, which you type into a compatible player app built by a third party. We neither make, sell nor control those apps.', 'Channels and VOD titles change over time. If a particular channel matters to you, ask the [team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['To order, message us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the available payment methods in the chat when you place your order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a fixed number of screens to play together. You may install the player on more devices, but only that number can stream at the same moment.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or publishing it online is forbidden, and such lines can be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for unlawful purposes, not to interfere with it, not to record or redistribute streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Service availability', p: ['We aim to keep the service stable, yet your experience also depends on your internet line, your device and third-party apps that we do not control. Uninterrupted access cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. Our [DMCA & Copyright Policy](/dmca/) describes how to report a concern.'] },
      { h: '9. Limits of liability', p: ['To the extent the law permits, Solid IPTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain intact.'] },
      { h: '10. Updates to these terms', p: ['We may revise these terms from time to time. The date at the top of this page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Get in touch', p: [`If you have a question about these terms, contact us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Solid IPTV | Privacy Policy and Your Data',
    metaDescription: 'Solid IPTV privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the subscription data we keep and how to use your data rights.',
    description: 'What this website and the Solid IPTV team collect, the reasons, and the choices you have.',
    sections: [
      { h: '1. Data controller', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch with us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data collected by the website', p: ['The site has no customer accounts and does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send inside WhatsApp.', 'Our hosting provider may process routine technical data, such as your IP address, browser type and the pages requested, in order to serve the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We do not use advertising or analytics cookies. The site keeps a single session flag in your browser so that the WhatsApp tip stays closed after you dismiss it. If that changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages, and we use them to answer you, process your order and provide support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy governs how messages are handled.'] },
      { h: '5. Subscription records', p: ['To operate your subscription we hold only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal obligations, and are deleted afterwards.'] },
      { h: '7. Disclosure', p: ['We never sell personal data. We pass it on only to providers who help operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Changes', p: ['We may amend this policy. The “last updated” date identifies the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Solid IPTV | 5-Day Refund Policy',
    metaDescription: 'Solid IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Full steps and conditions.',
    description: 'When a Solid IPTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before purchase', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be repaired in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To make a request, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Cases without a refund', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection slower than the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Help first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/fix-iptv-buffering/), are fixed quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds return through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Statutory rights', p: ['Nothing in this policy changes the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Solid IPTV | DMCA & Copyright Policy',
    metaDescription: 'Solid IPTV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can report a copyright concern to Solid IPTV, and how counter-notices are treated.',
    sections: [
      { h: '1. Our stance', p: ['Solid IPTV respects the owners of content and expects its customers to do likewise. We review each copyright notice and act on valid ones, which may include removing or disabling access to the material.'] },
      { h: '2. Submitting a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'Identification of the copyrighted work you believe has been infringed', 'A description of the material or channel concerned that is clear enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the rights holder, its agent or the law has not authorised the use', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not suggest endorsement.'] },
    ],
  },
};
