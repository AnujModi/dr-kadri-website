import AppointmentForm from "../components/AppointmentForm";
import HoursList from "../components/HoursList";
import InstagramLink from "../components/InstagramLink";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import { directionsUrl, mapEmbedUrl, practice } from "../data/practice";
import { practiceSchema } from "../data/schema";
import { seoData } from "../data/seoData";

export default function Contact() {
  return (
    <section className="py-12 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto">
      <SEO {...seoData.contact} schema={[practiceSchema]} />
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

        {/* Left Side: Info */}
        <div className="flex-1 space-y-12">
          <Reveal>
            <h1 className="text-5xl font-display italic mb-8 text-gray-800">Get in touch.</h1>
            <p className="text-gray-600 font-light max-w-sm">
              We are currently accepting new patients. Reach out to schedule your initial consultation.
            </p>
          </Reveal>

          <div className="space-y-8">
            <Reveal>
              <div>
                <h2 className="text-xs uppercase tracking-widest text-gray-600 mb-2">Location</h2>
                <p className="text-lg text-gray-700">530 Newnan Street<br />Carrollton, GA 30117</p>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-xs uppercase tracking-widest text-gray-600 mb-2">Contact</h2>
                <p className="text-lg text-gray-700">
                  <a href="mailto:info@carrolltonperio.com" className="underline hover:text-gray-900">info@carrolltonperio.com</a>
                </p>
                <p className="text-lg text-gray-700">
                  <a href="tel:+17708320089" className="hover:text-gray-900">(770) 832-0089</a>
                </p>
                <p className="text-sm text-gray-600 mt-1">Fax: (770) 830-9531</p>
                <InstagramLink className="mt-2 text-lg text-gray-700" />
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-xs uppercase tracking-widest text-gray-600 mb-2">Office Hours</h2>
                <HoursList />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right Side: Additional Info */}
        <div className="flex-1 bg-gray-50 p-6 sm:p-10 rounded-sm">
          <Reveal width="100%">
            <h2 id="appointment" className="scroll-mt-32 text-2xl font-display italic text-gray-800 mb-4">
              Request an appointment
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Tell us how to reach you and we will call to arrange a time. You can also call{" "}
              <a href={practice.phoneHref} className="underline underline-offset-2">{practice.phone}</a>.
            </p>
            <AppointmentForm />
          </Reveal>
        </div>
      </div>

      {/* Map and directions */}
      <div className="mt-20 sm:mt-32 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl font-display italic text-gray-800">Find our office</h2>
            <p className="mt-2 text-sm text-gray-600">530 Newnan Street, Carrollton, GA 30117</p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center shrink-0 bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            Get directions <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
        <iframe
          title="Map to Carrollton Periodontics at 530 Newnan Street"
          src={mapEmbedUrl}
          className="block w-full h-[320px] sm:h-[450px] border-0 bg-gray-100"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}