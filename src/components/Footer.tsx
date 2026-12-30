import { Link } from "react-router-dom";
import { officeHours, practice } from "../data/practice";
import InstagramLink from "./InstagramLink";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 md:pt-24 pb-28 md:pb-12 px-6 sm:px-12 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Branding Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tighter uppercase text-gray-800">
              Carrollton Periodontics
            </span>
            <span className="text-xs uppercase tracking-widest text-gray-600">
              & Implant Dentistry
            </span>
          </div>
          <p className="text-gray-600 font-light text-sm max-w-xs leading-relaxed">
            Dedicated to providing the highest standard of periodontal and dental implant care in a compassionate environment.
          </p>
          <address className="not-italic text-sm text-gray-600 leading-loose">
            {practice.address.street}<br />
            {practice.address.city}, {practice.address.state} {practice.address.zip}<br />
            <a href={practice.phoneHref} className="hover:text-gray-900 underline underline-offset-4">{practice.phone}</a>
          </address>
          <InstagramLink className="text-sm text-gray-600 hover:text-gray-900" />
        </div>

        {/* Services Column */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gray-600 mb-6">Services</h2>
          <ul className="space-y-1 text-sm text-gray-600">
            <li><Link to="/periodontal-disease" className="inline-block py-1 hover:text-gray-800 transition-colors">Periodontal Disease</Link></li>
            <li><Link to="/non-surgical-procedures" className="inline-block py-1 hover:text-gray-800 transition-colors">Non-Surgical Procedures</Link></li>
            <li><Link to="/surgical-procedures" className="inline-block py-1 hover:text-gray-800 transition-colors">Surgical Procedures</Link></li>
            <li><Link to="/tmj" className="inline-block py-1 hover:text-gray-800 transition-colors">TMJ</Link></li>
          </ul>
        </div>

        {/* Information Column */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gray-600 mb-6">Information</h2>
          <ul className="space-y-1 text-sm text-gray-600">
            <li><Link to="/about" className="inline-block py-1 hover:text-gray-800 transition-colors">About Us</Link></li>
            <li><Link to="/disclaimer" className="inline-block py-1 hover:text-gray-800 transition-colors">Disclaimer</Link></li>
            <li><Link to="/patient-info" className="inline-block py-1 hover:text-gray-800 transition-colors">Patient Information</Link></li>
            <li><Link to="/referring-doctors" className="inline-block py-1 hover:text-gray-800 transition-colors">Referring Doctors</Link></li>
            <li><Link to="/our-team" className="inline-block py-1 hover:text-gray-800 transition-colors">Our Team</Link></li>
            <li><Link to="/contact" className="inline-block py-1 hover:text-gray-800 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Hours Column */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-gray-600 mb-6">Hours</h2>
          <ul className="space-y-2 text-sm text-gray-600 font-light">
            {officeHours.map(({ days, label }) => <li key={days}>{days}: <span className="whitespace-nowrap">{label}</span></li>)}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p suppressHydrationWarning className="text-[11px] uppercase tracking-widest text-gray-600">
          © {new Date().getFullYear()} Carrollton Periodontics. All Rights Reserved.
        </p>
        <p className="text-[11px] uppercase tracking-widest text-gray-600">
          Design by Excellence
        </p>
      </div>
    </footer>
  );
}
