import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Solid IPTV Features: 4K Streams, EPG & VOD';
const description =
  'Solid IPTV features: 4K streams, an EPG guide, three login types, 50,000+ channels and 200,000+ VOD titles in the best IPTV subscription, with 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'A channel list that reads like a TV guide',
    text: 'Channels are grouped by genre and country, each with its logo and the programme airing now. Jump between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most players'],
    image: '/images/player/sl-02.webp',
    alt: 'Solid IPTV player showing a football match in progress with the sports channel list beside it',
    w: 1920,
    h: 951,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and ratings. Episodes are split by season, and most players pick up at the minute you paused.',
    points: ['Movies and full series', 'Posters, ratings and plots', 'Resume where you stopped in most players'],
    image: '/images/player/sl-09.webp',
    alt: 'Solid IPTV VOD category with rows of film posters in a Spanish-language shelf',
    w: 1920,
    h: 920,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One subscription for TV, laptop and phone',
    text: 'Put the player on every device you own. Your plan sets how many play together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate install guide for each device'],
    image: '/images/sections/sl-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick that can all run Solid IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Solid IPTV"
        lead="Solid IPTV combines live TV, a VOD library, a programme guide and three login types in one subscription. This page explains what each part means in daily use, so you can compare the [plans](/pricing/) with confidence."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            Each one comes with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three login formats" id="login-title">
            We send the format that fits your device. The [getting started help](/support/getting-started/#login-details) covers each one in more detail.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, username and password. It brings in the groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
