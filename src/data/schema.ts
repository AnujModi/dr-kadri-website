import { doctorData } from './doctorData';
import type { Faq } from './faq';
import { directionsUrl, officeHours, practice } from './practice';

export type Schema = Record<string, unknown>;
const { siteUrl, address } = practice;
const absolute = (path: string) => siteUrl + encodeURI(path);

const person = (id: keyof typeof doctorData, name: string, alumniOf: string[]) => ({
  '@type': 'Person',
  '@id': `${siteUrl}/our-team/${id}#person`,
  name,
  jobTitle: 'Periodontist',
  url: `${siteUrl}/our-team/${id}`,
  image: absolute(doctorData[id].image),
  alumniOf: alumniOf.map(school => ({ '@type': 'CollegeOrUniversity', name: school })),
});

// No aggregateRating on purpose: Google does not allow a business to mark up
// ratings of itself, and the previous 5.0 / 100 did not match any visible source.
export const practiceSchema: Schema = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  '@id': `${siteUrl}/#organization`,
  name: practice.name,
  alternateName: 'Carrollton Perio',
  description: 'Periodontal care, gum grafting, and dental implants in Carrollton, Georgia.',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/images/logo.jpeg`,
  image: [`${siteUrl}/images/social-share.jpg`, `${siteUrl}/images/carousel/Moses-031-2000x680.jpeg`],
  telephone: '+1-770-832-0089',
  faxNumber: '+1-770-830-9531',
  email: practice.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: address.street,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.zip,
    addressCountry: 'US',
  },
  hasMap: directionsUrl,
  sameAs: [practice.instagramUrl],
  openingHoursSpecification: officeHours.flatMap(({ schema }) =>
    schema ? [{ '@type': 'OpeningHoursSpecification', ...schema }] : []),
  areaServed: { '@type': 'City', name: 'Carrollton, Georgia' },
  employee: [
    person('dr-moses', 'Dr. Donna Thomas-Moses', ['University of Mississippi School of Dentistry', 'Medical College of Georgia']),
    person('dr-hazeka', 'Dr. Hazeka Kadri', ['Boston University Henry M. Goldman School of Dental Medicine', 'University of Pennsylvania']),
  ],
};

export const faqSchema = (items: Faq[]): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

const names: Record<string, string> = {
  'about': 'About Us',
  'patient-info': 'Patient Information',
  'periodontal-disease': 'Periodontal Disease',
  'non-surgical-procedures': 'Non-Surgical Procedures',
  'surgical-procedures': 'Surgical Procedures',
  'referring-doctors': 'Referring Doctors',
  'our-team': 'Our Team',
  'tmj': 'TMJ Treatment',
  'contact': 'Contact',
  'disclaimer': 'Disclaimer & Privacy Policy',
};

export function breadcrumbSchema(pathname: string, title: string): Schema {
  const parts = pathname.split('/').filter(Boolean);
  const items = parts.map((part, index) => ({
    name: names[part] ?? title.split(' | ')[0],
    path: '/' + parts.slice(0, index + 1).join('/'),
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: siteUrl + path,
    })),
  };
}
