import { practice } from '../data/practice';

export interface AppointmentRequest {
  name: string;
  phone: string;
  email: string;
  patient: string;
  day: string;
  time: string;
}

export interface FormService { endpoint: string; siteKey: string }

// Requests are emailed only when both values are set, so the form can never be
// published without its bot check. Otherwise it opens the visitor's email app.
export function formServiceFrom(formId = '', siteKey = ''): FormService | null {
  if (!/^[a-z0-9]+$/i.test(formId) || !/^[\w-]+$/.test(siteKey)) return null;
  return { endpoint: `https://formspree.io/f/${formId}`, siteKey };
}
export const formService = formServiceFrom(import.meta.env.VITE_FORMSPREE_ID, import.meta.env.VITE_TURNSTILE_SITE_KEY);

const labels: Record<keyof AppointmentRequest, string> = {
  name: 'Name', phone: 'Phone', email: 'Email', patient: 'Patient type', day: 'Preferred day', time: 'Preferred time',
};

/** Opens the visitor's own email app with the request filled in. */
export function appointmentMailto(request: AppointmentRequest): string {
  const body = (Object.keys(labels) as (keyof AppointmentRequest)[])
    .filter(key => request[key]).map(key => `${labels[key]}: ${request[key]}`).join('\r\n');
  return `mailto:${practice.email}?subject=${encodeURIComponent('Appointment request')}&body=${encodeURIComponent(body)}`;
}

export async function sendAppointment(endpoint: string, data: FormData): Promise<void> {
  const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
}
