import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Solid IPTV Order Form: Pick 3, 6 or 12 Months';
const description =
  'Solid IPTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Every plan includes 4K, the EPG guide and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your Solid IPTV order"
        lead="Select your plan, screens and device and we turn them into a WhatsApp message ready to send. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? Check [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
