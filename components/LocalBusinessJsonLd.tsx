// Draft: add address, telephone and email only after owner confirmation.
// Keep one stable business identity on both the homepage and Contact route.
const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.b-tec.org/#business',
  name: 'b-tec',
  url: 'https://www.b-tec.org/',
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
