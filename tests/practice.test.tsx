import { screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import AppointmentForm from '../src/components/AppointmentForm';
import manifest from '../src/data/imageManifest.json';
import { patientInfo } from '../src/data/patientInfo';
import { practiceSchema } from '../src/data/schema';
import { testimonials } from '../src/data/testimonials';
import { appointmentMailto } from '../src/utils/appointment';
import { renderWithUser } from './helpers/render';

it('publishes only confirmed fixed hours to search engines, and no rating', () => {
  expect(practiceSchema.openingHoursSpecification).toEqual([
    expect.objectContaining({ dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '17:00' }),
  ]);
  expect(practiceSchema).not.toHaveProperty('aggregateRating');
});

it('quotes homepage testimonials word for word', () => {
  const source = patientInfo.find(item => item.id === 'patient-testimonials')!.content;
  for (const { quote, author } of testimonials) {
    expect(source).toContain(quote);
    expect(source).toContain(`— ${author}`);
  }
});

it('lists optimized sizes for the homepage photo', () => {
  expect(manifest['/images/carrollton-doctors.jpg'].s).toContain(800);
});

it('writes an email request that keeps special characters intact', () => {
  const url = appointmentMailto({ name: 'A & B', phone: '555', email: '', patient: 'New patient', day: 'Any day', time: 'Morning' });
  const body = decodeURIComponent(url.split('&body=')[1]);
  expect(url).toMatch(/^mailto:info@carrolltonperio\.com\?subject=/);
  expect(body).toContain('Name: A & B');
  expect(body).not.toContain('Email:');
});

async function submitForm(response: () => Promise<Response>) {
  const fetchMock = vi.fn(response);
  vi.stubGlobal('fetch', fetchMock);
  const { user } = renderWithUser(<AppointmentForm endpoint="https://formspree.io/f/test" />);
  await user.type(screen.getByLabelText('Full name'), 'Test Person');
  await user.type(screen.getByLabelText('Phone'), '7705550100');
  await user.click(screen.getByRole('button', { name: 'Request appointment' }));
  return fetchMock;
}

it('confirms a request only after the form service accepts it', async () => {
  const fetchMock = await submitForm(async () => new Response('{}', { status: 200 }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Your request was sent'));
  expect(fetchMock).toHaveBeenCalledOnce();
});

it('gives the phone number when the request cannot be sent', async () => {
  await submitForm(async () => new Response('{}', { status: 500 }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('could not be sent. Please call (770) 832-0089'));
  expect(screen.getByLabelText('Full name')).toHaveValue('Test Person');
});
