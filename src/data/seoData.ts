import { practice } from './practice';

export interface PageSEO {
  title: string;
  description: string;
}

export const seoData = {
  home: {
    title: 'Periodontist & Dental Implants in Carrollton, GA | Carrollton Periodontics',
    description: 'Periodontists Dr. Donna Thomas-Moses and Dr. Hazeka Kadri treat gum disease and provide gum grafting and dental implants in Carrollton, GA. Call (770) 832-0089.',
  },
  contact: {
    title: 'Contact & Appointment Requests | Carrollton Periodontics',
    description: 'Request an appointment at Carrollton Periodontics, 530 Newnan Street, Carrollton, GA 30117. Call (770) 832-0089 for hours, directions, and scheduling.',
  },
  about: {
    title: 'About Our Periodontal Practice | Carrollton Periodontics',
    description: 'Meet the two doctors behind Carrollton Periodontics, their training, and their shared approach to patient-centered periodontal care in Carrollton, GA.',
  },
  patientInfo: {
    title: 'New Patient Information & FAQs | Carrollton Periodontics',
    description: 'Plan your first visit to Carrollton Periodontics: what to bring, scheduling, insurance, patient forms, comfort options, and answers to common questions.',
  },
  periodontalDisease: {
    title: 'Gum Disease Treatment in Carrollton, GA | Carrollton Periodontics',
    description: 'What periodontal (gum) disease is, the warning signs, how it progresses, and how our Carrollton, GA periodontists diagnose and treat it.',
  },
  nonSurgical: {
    title: 'Non-Surgical Gum Treatment in Carrollton, GA | Carrollton Periodontics',
    description: 'Non-surgical periodontal care in Carrollton, GA, including scaling and root planing, periodontal maintenance, bruxism treatment, and cone beam CT scans.',
  },
  surgical: {
    title: 'Periodontal Surgery in Carrollton, GA | Carrollton Periodontics',
    description: 'Conservative periodontal surgery in Carrollton, GA: gum grafting, bone grafting, crown lengthening, tooth extractions, and dental implants.',
  },
  tmj: {
    title: 'TMJ Treatment in Carrollton, GA | Carrollton Periodontics',
    description: 'Learn about TMJ disorders, common symptoms such as jaw pain and clicking, and the treatment options available at our Carrollton, GA office.',
  },
  referringDoctors: {
    title: 'For Referring Doctors | Carrollton Periodontics',
    description: 'Referral form and professional resources for dentists referring patients to Carrollton Periodontics & Implant Dentistry in Carrollton, GA.',
  },
  ourTeam: {
    title: 'Our Periodontists | Carrollton Periodontics',
    description: 'Meet Dr. Donna Thomas-Moses and Dr. Hazeka Kadri, the periodontists at Carrollton Periodontics & Implant Dentistry in Carrollton, GA.',
  },
  teamStaff: {
    title: 'Meet Our Hygienists & Staff | Carrollton Periodontics',
    description: 'Meet the hygienists, surgical assistant, and coordinators who look after patients at Carrollton Periodontics in Carrollton, GA.',
  },
  officeTour: {
    title: 'Office Tour | Carrollton Periodontics',
    description: 'See photos of our periodontal office at 530 Newnan Street in Carrollton, GA before your first visit.',
  },
  'dr-moses': {
    title: 'Dr. Donna Thomas-Moses, Periodontist | Carrollton Periodontics',
    description: 'Dr. Donna Thomas-Moses, DMD, has practiced periodontics in Carrollton, Georgia since 1992. Read about her training, service, and affiliations.',
  },
  'dr-hazeka': {
    title: 'Dr. Hazeka Kadri, Periodontist | Carrollton Periodontics',
    description: 'Dr. Hazeka Kadri trained in periodontics and periodontal prosthesis at the University of Pennsylvania. Read about her education and approach to care.',
  },
  disclaimer: {
    title: 'Disclaimer & Privacy Policy | Carrollton Periodontics',
    description: 'Website disclaimer, privacy policy, and accessibility information for Carrollton Periodontics & Implant Dentistry.',
  },
  notFound: {
    title: 'Page Not Found | Carrollton Periodontics',
    description: 'The page you are looking for could not be found.',
  },
} satisfies Record<string, PageSEO>;

// Hand-written summaries for the pages patients search for most.
const sectionDescriptions: Record<string, string> = {
  'dental-implants': 'Dental implants in Carrollton, GA: how they replace missing teeth, placement, bone grafting, overdentures, aftercare, and cost considerations.',
  'gingival-grafting': 'Gum grafting in Carrollton, GA for gum recession: why it is recommended, how the procedure works, and what to expect afterwards.',
  'bone-grafting': 'Bone grafting in Carrollton, GA to rebuild lost jaw bone and prepare for dental implants, including ridge, sinus, and socket procedures.',
  'crown-lengthening': 'Crown lengthening in Carrollton, GA: when it is needed for a restoration or a “gummy smile”, and what the procedure involves.',
  'scaling-root-planing': 'Scaling and root planing, also called deep cleaning, treats gum disease without surgery. See what the procedure involves at our Carrollton office.',
  'patient-testimonials': 'Read what patients have written about their care at Carrollton Periodontics in Carrollton, GA.',
  'frequently-asked-questions': 'Answers to common questions about periodontal visits: comfort, x-rays, insurance, surgery, and whether teeth can be saved.',
};

interface SectionLike { id: string; title: string; introContent?: string; content?: string }

/** Unique title and description for a page that is generated from treatment or patient data. */
export function sectionSeo(item: SectionLike): PageSEO {
  const text = (item.introContent || item.content || item.title).replace(/\s+/g, ' ').trim();
  const summary = text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, '').replace(/[,;:–-]$/, '')}…`;
  return {
    title: `${item.title} | ${practice.shortName}, GA`,
    description: sectionDescriptions[item.id] ?? summary,
  };
}
