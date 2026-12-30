// Single source of truth for practice facts. Change them here and nowhere else.
export const practice = {
  name: 'Carrollton Periodontics & Implant Dentistry',
  shortName: 'Carrollton Periodontics',
  // The one public host. Canonicals, sitemap, and structured data all use it.
  siteUrl: 'https://www.carrolltonperio.com',
  phone: '(770) 832-0089',
  phoneHref: 'tel:+17708320089',
  fax: '(770) 830-9531',
  email: 'info@carrolltonperio.com',
  instagramUrl: 'https://www.instagram.com/carrolltonperio/',
  instagramHandle: '@carrolltonperio',
  address: { street: '530 Newnan Street', city: 'Carrollton', state: 'GA', zip: '30117' },
};

export const fullAddress = `${practice.address.street}, ${practice.address.city}, ${practice.address.state} ${practice.address.zip}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`;
export const googleListingUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${practice.name}, ${fullAddress}`)}`;

export interface OfficeHours {
  days: string;
  label: string;
  // Only fixed opening times are published to search engines.
  schema?: { dayOfWeek: string[]; opens: string; closes: string };
}

// CLIENT CONFIRM: Friday. The site previously published three different answers
// ("By appointment only", "8am-2pm" in structured data, and "Monday - Friday").
export const officeHours: OfficeHours[] = [
  {
    days: 'Monday & Wednesday',
    label: '8:00 am – 5:00 pm',
    schema: { dayOfWeek: ['Monday', 'Wednesday'], opens: '08:00', closes: '17:00' },
  },
  {
    days: 'Tuesday & Thursday',
    label: '8:00 am – 3:00 pm',
    schema: { dayOfWeek: ['Tuesday', 'Thursday'], opens: '08:00', closes: '15:00' },
  },
  { days: 'Friday', label: 'By appointment only' },
  { days: 'Saturday – Sunday', label: 'Closed' },
];

/** Short form of the fixed opening times, for the bar at the top of the page. */
export const hoursSummary = 'Mon & Wed 8 am – 5 pm · Tue & Thu 8 am – 3 pm';
