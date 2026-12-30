import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { practice } from "../data/practice";
import HumanCheck from "./HumanCheck";
import { appointmentMailto, formService, sendAppointment, type AppointmentRequest, type FormService } from "../utils/appointment";

type Status = "idle" | "sending" | "sent" | "email" | "check" | "error";

const field = "mt-1 block w-full min-h-11 border border-gray-400 bg-white px-3 py-2 text-base text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900";
const label = "block text-sm font-medium text-gray-800";

export default function AppointmentForm({ service = formService }: { service?: FormService | null }) {
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!service) {
      setStatus("email");
      window.location.href = appointmentMailto(Object.fromEntries(data) as unknown as AppointmentRequest);
      return;
    }
    if (!data.get("cf-turnstile-response")) {
      setStatus("check");
      return;
    }
    setStatus("sending");
    try {
      await sendAppointment(service.endpoint, data);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      setAttempt(count => count + 1); // Each check code works only once.
    }
  };

  return (
    // POST keeps details out of the address bar if this is sent before scripts load.
    <form onSubmit={submit} method="post" action={service?.endpoint} aria-label="Appointment request" className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <label className={label}>Full name
          <input className={field} name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label className={label}>Phone
          <input className={field} name="phone" type="tel" autoComplete="tel" required maxLength={30} />
        </label>
        <label className={label}>Email (optional)
          <input className={field} name="email" type="email" autoComplete="email" maxLength={150} />
        </label>
        <label className={label}>Have you visited us before?
          <select className={field} name="patient" defaultValue="New patient">
            <option>New patient</option>
            <option>Returning patient</option>
          </select>
        </label>
        <label className={label}>Preferred day
          <select className={field} name="day" defaultValue="Any day">
            {["Any day", "Monday", "Tuesday", "Wednesday", "Thursday"].map(day => <option key={day}>{day}</option>)}
          </select>
        </label>
        <label className={label}>Preferred time
          <select className={field} name="time" defaultValue="Any time">
            {["Any time", "Morning", "Afternoon"].map(time => <option key={time}>{time}</option>)}
          </select>
        </label>
      </div>
      {/* Hidden from people; Formspree discards entries that fill it in. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="_subject" value="New appointment request from the website" />
      <p className="text-sm text-gray-600">
        This form is for scheduling only. Please do not include health details. For pain or an emergency, call{" "}
        <a href={practice.phoneHref} className="whitespace-nowrap underline underline-offset-2">{practice.phone}</a>.
      </p>
      <p className="text-sm text-gray-600">
        We will contact you during office hours to confirm a time. We use these details only to arrange your visit. See our{" "}
        <Link to="/disclaimer" className="underline underline-offset-2">privacy policy</Link>.
      </p>
      {service && <HumanCheck key={attempt} siteKey={service.siteKey} />}
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-11 w-full sm:w-auto bg-gray-800 px-8 py-3 text-sm uppercase tracking-widest text-white hover:bg-gray-700 transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
      >
        {status === "sending" ? "Sending…" : "Request appointment"}
      </button>
      <p role="status" className="text-gray-800">
        {status === "sent" && "Thank you. Your request was sent, and our office will contact you to confirm a time."}
        {status === "email" && `Your email app should now be open with the request filled in. Press send to finish, or call ${practice.phone}.`}
        {status === "check" && `Please wait for the "Success" check above the button, then try again. If it does not appear, call ${practice.phone}.`}
        {status === "error" && `Your request could not be sent. Please call ${practice.phone} or email ${practice.email}.`}
      </p>
    </form>
  );
}
