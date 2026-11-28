// Owner-confirmed business details; no public telephone supplied.
// Keep one stable business identity on both the homepage and Contact route.
const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.b-tec.org/#business',
  name: 'b-tec',
  url: 'https://www.b-tec.org/',
  email: 'hello@b-tec.org',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '744 Olde Oak Drive',
    addressLocality: 'Bourbonnais',
    addressRegion: 'IL',
    postalCode: '60914',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Kankakee County, Illinois' },
    { '@type': 'Place', name: 'South suburbs of Chicago, Illinois' },
  ],
};

export default function LocalBusinessJsonLd() {
  return (
    <script
      id="btec-local-business"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }}
    />
  );
}
