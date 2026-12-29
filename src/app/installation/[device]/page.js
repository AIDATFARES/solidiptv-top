import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Solid IPTV on Firestick and Fire TV: grab a player from the Amazon Appstore, log in and stream 50,000+ channels in up to 4K. Short steps and 24/7 help.',
  'android-tv': 'Solid IPTV on Android TV and Google TV: add a player from Google Play, log in and watch live TV plus 200,000+ VOD titles on the big screen, step by step.',
  'samsung-tv': 'Solid IPTV on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and watch in 4K with the EPG guide on screen.',
  'lg-tv': 'Solid IPTV on LG Smart TV: add a webOS player, connect your playlist and stream live sport, news and films without extra hardware. Quick fixes included.',
  'apple-tv': 'Solid IPTV on Apple TV: download an App Store player, log in with the Siri Remote and watch live channels and 4K films on tvOS. Clear, quick steps.',
  mag: 'Solid IPTV on a MAG box: send us the MAC address, type in the portal URL, restart and the channels load with the EPG. Error fixes and 24/7 WhatsApp help.',
  iphone: 'Solid IPTV on iPhone and iPad: install a player, log in and take live TV and series with you, then AirPlay to the TV when you are home. Fast setup.',
  android: 'Solid IPTV on Android phones and tablets: add a Google Play player, log in and watch live TV on the move, or cast it to your TV with a single tap.',
  windows: 'Solid IPTV on a Windows PC: watch live TV and 4K films using a Microsoft Store player or VLC with your M3U link. Easy steps plus common fixes.',
  mac: 'Solid IPTV on Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ VOD titles. Simple steps.',
};

const guideTitle = (name) => {
  const long = `Solid IPTV on ${name}: Easy Setup Guide`;
  return long.length <= 60 ? long : `Solid IPTV on ${name}: Setup`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Solid IPTV setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guide me on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up Solid IPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Common {g.device.short} problems</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Blocked on a step?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or look through the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy pages</p>
              <ul>
                <li><Link href="/devices/">All devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/">Getting started</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Time to watch on ${g.device.short}?`}
        text="Pick a [Solid IPTV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login comes through on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the team"
      />
    </>
  );
}
