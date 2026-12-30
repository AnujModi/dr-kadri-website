import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import TeamNav from "../components/TeamNav";
import { seoData } from "../data/seoData";
import { doctorData } from "../data/doctorData";
import Img from "../components/Img";

const doctors = [
  {
    name: doctorData["dr-moses"].name,
    role: doctorData["dr-moses"].title,
    slug: "dr-moses",
    image: doctorData["dr-moses"].image,
    degree: "DMD, Certificate in Periodontics",
    intro: "Practicing since 1992 — Over 30 years of clinical excellence in periodontics and implant dentistry."
  },
  {
    name: doctorData["dr-hazeka"].name,
    role: doctorData["dr-hazeka"].title,
    slug: "dr-hazeka",
    image: doctorData["dr-hazeka"].image,
    degree: doctorData["dr-hazeka"].credentials,
    intro: "Board-certified periodontist with expertise in prosthetic-driven restorations and advanced implant procedures."
  }
];

export default function OurTeam() {

  return (
    <section className="py-12 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen">
      <SEO {...seoData.ourTeam} />
      <div className="flex flex-col md:flex-row gap-12 md:gap-20">

        {/* Sidebar Navigation */}
        <TeamNav />

        {/* Main Content - Doctors Grid */}
        <div className="flex-1">
          <Reveal>
            <div className="mb-16">
              <h1 className="text-5xl font-display italic mb-4 text-gray-800">Our Doctors</h1>
              <p className="text-gray-600 font-light tracking-wide">Clinical excellence through specialized expertise.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {doctors.map((doc) => (
              <Link key={doc.slug} to={`/our-team/${doc.slug}`} className="group">
                <div className="aspect-[4/5] bg-gray-100 overflow-hidden mb-6 border border-gray-200">
                  <div className="w-full h-full transition-transform duration-600 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105">
                    {doc.image ? (
                      <Img
                        zoom={false}
                        src={doc.image}
                        alt={`Portrait of ${doc.name}`}
                        sizes="(min-width: 1280px) 400px, (min-width: 768px) 35vw, 100vw"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-600 italic">
                        [Image Placeholder]
                      </div>
                    )}
                  </div>
                </div>
                <Reveal>
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-600">{doc.role}</span>
                  <h2 className="text-3xl font-display mt-2 group-hover:italic transition-all text-gray-800">
                    {doc.name} —
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">{doc.degree}</p>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">{doc.intro}</p>
                </Reveal>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
