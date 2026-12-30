// Used at build time and in tests only: importing it in a page would pull every
// treatment article into that page's JavaScript.
import { nonSurgicalData } from './nonSurgicalData';
import { patientInfo } from './patientInfo';
import { periodontalData } from './periodontalData';
import { publicRoutes } from './publicRoutes';
import { referringData } from './referringData';
import { sectionPath } from './sections';
import { surgicalData } from './surgicalData';

const groups: [string, { id: string }[]][] = [
  ['/patient-info', patientInfo],
  ['/periodontal-disease', periodontalData],
  ['/non-surgical-procedures', nonSurgicalData],
  ['/surgical-procedures', surgicalData],
  ['/referring-doctors', referringData],
];

export const sectionRoutes = groups.flatMap(([base, items]) =>
  items.slice(1).map(item => sectionPath(base, items, item.id)));

export const allRoutes = [...publicRoutes, ...sectionRoutes];
