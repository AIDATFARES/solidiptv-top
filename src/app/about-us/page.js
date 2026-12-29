import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Solid IPTV About Us: A 4K Service for Home Viewers';
const description =
  'Solid IPTV is a straightforward 4K IPTV service for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD titles, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Plain information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you decide with every fact in front of you.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device only, so you read just the steps that apply.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message reaches a team member who looks at your actual setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind Solid IPTV"
        lead="Solid IPTV, which people also search for as SolidIPTV or Solid TV, is a [4K IPTV service](/features/) for viewers who want live TV, sport and films without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/sl-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service is</h2>
            <p>
              We stream live channels and a VOD library over your home internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by genre and country.
            </p>
            <h2>Why the name Solid</h2>
            <p>
              We chose it because a TV service should feel dependable. Most homes now watch on several screens at once and nobody wants a manual for that. So we keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain every step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Solid IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How we work every day" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Looking for something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which gives them a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on every valid notice from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions for the Solid IPTV team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
