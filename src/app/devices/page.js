import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Solid IPTV Devices: Firestick, Smart TV, MAG & More';
const description =
  'Solid IPTV works on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG boxes, iPhone, Android, Windows and Mac, using an Xtream, M3U or MAG portal login.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Which devices work with Solid IPTV"
        lead="Solid IPTV streams through player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can run it. Look up your device, see which app store it uses and open its [install guide](/installation/). A single plan covers all of them, and the screen count sets how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Is your device not listed? Anything that can run a player which reads Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or read how <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device suits you?"
        text="Tell the [Solid IPTV team](/contact/) what is connected to your TV and we will recommend the smoothest route. The [login help](/support/getting-started/#login-details) compares the options as well."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
