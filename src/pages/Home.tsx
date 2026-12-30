import { Link } from "react-router-dom";
import AppointmentForm from "../components/AppointmentForm";
import FaqList from "../components/FaqList";
import HeroCarousel, { heroImage, heroSizes } from "../components/HeroCarousel";
import HoursList from "../components/HoursList";
import Img from "../components/Img";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import { doctorData } from "../data/doctorData";
import { faqPreview } from "../data/faq";
import { directionsUrl, fullAddress, googleListingUrl, mapEmbedUrl, practice } from "../data/practice";
import { practiceSchema } from "../data/schema";
import { seoData } from "../data/seoData";
import { testimonials } from "../data/testimonials";

const services = [
  { title: "Dental Implants", path: "/surgical-procedures/dental-implants", text: "A lasting way to replace missing teeth, from a single tooth to a full arch." },
  { title: "Gum Disease Treatment", path: "/periodontal-disease", text: "Diagnosis and care for gingivitis and periodontitis, treated as conservatively as possible." },
  { title: "Gum Grafting", path: "/surgical-procedures/gingival-grafting", text: "Covers and protects roots exposed by gum recession." },
  { title: "Bone Grafting", path: "/surgical-procedures/bone-grafting", text: "Rebuilds lost jaw bone and prepares it for dental implants." },
  { title: "Scaling & Root Planing", path: "/non-surgical-procedures/scaling-root-planing", text: "A thorough deep cleaning to treat gum disease without surgery." },
  { title: "TMJ Treatment", path: "/tmj", text: "Evaluation and treatment options for jaw pain, clicking, and stiffness." },
];

const doctors = [
  { id: "dr-moses", name: "Dr. Donna Thomas-Moses", doctor: doctorData["dr-moses"], text: "In private periodontal practice in Carrollton since 1992, with extensive study in occlusion and TMD at the LD Pankey Institute." },
  { id: "dr-hazeka", name: "Dr. Hazeka Kadri", doctor: doctorData["dr-hazeka"], text: "Trained in periodontics and periodontal prosthesis at the University of Pennsylvania after earning her DMD at Boston University." },
];

const heading = "text-4xl sm:text-5xl font-display italic text-gray-800";
const textLink = "inline-block py-2 text-gray-800 underline underline-offset-8 decoration-gray-400 hover:decoration-gray-800 transition-colors";
const primaryButton = "inline-flex min-h-11 items-center justify-center bg-gray-800 text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-gray-700 transition-colors";
const secondaryButton = "inline-flex min-h-11 items-center justify-center border border-gray-800 text-gray-800 px-8 py-3 text-sm uppercase tracking-widest hover:bg-gray-800 hover:text-white transition-colors";
const wrap = "max-w-7xl mx-auto px-6 sm:px-12 py-16 md:py-24";

export default function Home() {
  return (
    <>
      <SEO {...seoData.home} schema={[practiceSchema]} preload={{ src: heroImage, sizes: heroSizes }} />
      <HeroCarousel />

      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 lg:gap-16">
          <Reveal><h1 className="text-gray-800">
            <span className="block mb-5 text-lg sm:text-xl leading-snug text-gray-600">Periodontist &amp; Dental Implants in Carrollton, GA</span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl leading-[1.1]">Clinical <br /> <span className="italic">Excellence.</span></span>
          </h1></Reveal>
          <div className="space-y-8">
            <Reveal><p className="text-lg text-gray-600 max-w-md font-light leading-relaxed">
              Providing specialized periodontal care with a focus on patient-centered results. A referral is not required.
            </p></Reveal>
            <Reveal width="100%"><div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link to="/contact#appointment" className={primaryButton}>Request Appointment</Link>
              <a href={practice.phoneHref} className={secondaryButton}>Call {practice.phone}</a>
            </div></Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="services" className="border-t border-gray-200">
        <div className={wrap}>
          <Reveal><h2 id="services" className={heading}>How we can help</h2></Reveal>
          <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
            {services.map(({ title, path, text }, i) => (
              <li key={path} className="border-t border-gray-300 py-8">
                <Reveal width="100%" delay={(i % 3) * 0.1}>
                <h3 className="text-xl font-medium"><Link to={path} className={textLink}>{title}</Link></h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-10 gap-y-2">
            <Link to="/surgical-procedures" className={textLink}>All surgical procedures</Link>
            <Link to="/non-surgical-procedures" className={textLink}>All non-surgical procedures</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="doctors" className="bg-cream-dark">
        <div className={wrap}>
          <Reveal><h2 id="doctors" className={heading}>Meet your periodontists</h2></Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-12 lg:gap-16">
            {doctors.map(({ id, name, doctor, text }, i) => (
              <Reveal key={id} width="100%" delay={i * 0.1}><article className="grid grid-cols-[7rem_1fr] sm:grid-cols-[11rem_1fr] gap-6 sm:gap-8 items-start">
                <div className="group aspect-[4/5] overflow-hidden bg-gray-100">
                  <Img src={doctor.image} alt={`Portrait of ${name}`} sizes="(min-width: 640px) 176px, 112px" className="w-full h-full object-cover object-top transition-transform duration-600 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-800">{name}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{text}</p>
                  <Link to={`/our-team/${id}`} className={`mt-3 ${textLink}`}>About {name}</Link>
                </div>
              </article></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews" className={wrap}>
        <Reveal><h2 id="reviews" className={heading}>What patients say</h2></Reveal>
        <div className="mt-10 grid lg:grid-cols-3 gap-10">
          {testimonials.map(({ quote, author }, i) => (
            <Reveal key={author} width="100%" delay={i * 0.1}><figure className="border-l-2 border-gray-300 pl-6">
              <blockquote className="text-lg text-gray-700 leading-relaxed">“{quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-gray-600">{author}</figcaption>
            </figure></Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-gray-600">Testimonials provided by the practice.</p>
        <div className="mt-2 flex flex-wrap gap-x-10 gap-y-2">
          <Link to="/patient-info/patient-testimonials" className={textLink}>Read all testimonials</Link>
          <a href={googleListingUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
            See our reviews on Google<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="questions" className="border-t border-gray-200">
        <div className={`${wrap} grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16`}>
          <div>
            <Reveal><h2 id="questions" className={heading}>Before your first visit</h2></Reveal>
            <Link to="/patient-info/frequently-asked-questions" className={`mt-6 ${textLink}`}>All questions and answers</Link>
          </div>
          <FaqList items={faqPreview} preview />
        </div>
      </section>

      <section aria-labelledby="visit" className="bg-cream-dark">
        <div className={`${wrap} grid lg:grid-cols-2 gap-12 lg:gap-16`}>
          <div>
            <Reveal><h2 id="visit" className={heading}>Request an appointment</h2></Reveal>
            <p className="mt-6 mb-8 text-gray-600 leading-relaxed">Tell us how to reach you and we will call to arrange a time.</p>
            <AppointmentForm />
          </div>
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="mb-3 font-medium text-gray-800">Our office</h3>
                <address className="not-italic text-gray-700 leading-relaxed">
                  {practice.address.street}<br />{practice.address.city}, {practice.address.state} {practice.address.zip}
                </address>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 ${textLink}`}>
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </div>
              <div>
                <h3 className="mb-3 font-medium text-gray-800">Hours</h3>
                <HoursList />
              </div>
            </div>
            <iframe title={`Map to ${fullAddress}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block w-full h-80 border-0 bg-gray-100" />
          </div>
        </div>
      </section>
    </>
  );
}
