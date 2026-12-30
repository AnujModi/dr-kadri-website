import { screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import AppointmentForm from '../src/components/AppointmentForm';
import manifest from '../src/data/imageManifest.json';
import { patientInfo } from '../src/data/patientInfo';
import { practiceSchema } from '../src/data/schema';
import { testimonials } from '../src/data/testimonials';
import { appointmentMailto, formServiceFrom } from '../src/utils/appointment';
import { renderPage } from './helpers/render';

it('publishes only confirmed fixed hours to search engines, and no rating', () => {
  expect(practiceSchema.openingHoursSpecification).toEqual([
    expect.objectContaining({ dayOfWeek: ['Monday', 'Wednesday'], opens: '08:00', closes: '17:00' }),
    expect.objectContaining({ dayOfWeek: ['Tuesday', 'Thursday'], opens: '08:00', closes: '15:00' }),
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

const service = { endpoint: 'https://formspree.io/f/test', siteKey: 'test-key' };

afterEach(() => vi.unstubAllGlobals());

async function submitForm(response: () => Promise<Response>, code = 'one-time-code') {
  const fetchMock = vi.fn(response);
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('IntersectionObserver', class {
    callback: (entries: { isIntersecting: boolean }[]) => void;
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) { this.callback = callback; }
    observe() { this.callback([{ isIntersecting: true }]); }
    disconnect() {}
  });
  vi.stubGlobal('turnstile', {
    remove: vi.fn(),
    render: (element: HTMLElement) => {
      const input = Object.assign(document.createElement('input'), { type: 'hidden', name: 'cf-turnstile-response', value: code });
      element.replaceChildren(input);
      return 'widget';
    },
  });
  const { user } = renderPage(<AppointmentForm service={service} />);
  await user.type(screen.getByLabelText('Full name'), 'Test Person');
  await user.type(screen.getByLabelText('Phone'), '7705550100');
  await user.click(screen.getByRole('button', { name: 'Request appointment' }));
  return fetchMock;
}

it('sends nothing until the bot check has passed', async () => {
  const fetchMock = await submitForm(async () => new Response('{}', { status: 200 }), '');
  expect(fetchMock).not.toHaveBeenCalled();
  expect(screen.getByRole('status')).toHaveTextContent('call (770) 832-0089');
});

it('turns on sending only when the form ID and the bot check key are both set', () => {
  expect(formServiceFrom('abc123', '')).toBeNull();
  expect(formServiceFrom('', '0x4AAA')).toBeNull();
  expect(formServiceFrom('abc123', '0x4AAA_b-c')).toEqual({ endpoint: 'https://formspree.io/f/abc123', siteKey: '0x4AAA_b-c' });
});

it('confirms a request only after the form service accepts it', async () => {
  const fetchMock = await submitForm(async () => new Response('{}', { status: 200 }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Your request was sent'));
  expect(fetchMock).toHaveBeenCalledOnce();
  const [, request] = fetchMock.mock.calls[0] as unknown as [string, { body: FormData }];
  expect(request.body.get('cf-turnstile-response')).toBe('one-time-code');
});

it('gives the phone number when the request cannot be sent', async () => {
  await submitForm(async () => new Response('{}', { status: 500 }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('could not be sent. Please call (770) 832-0089'));
  expect(screen.getByLabelText('Full name')).toHaveValue('Test Person');
});
