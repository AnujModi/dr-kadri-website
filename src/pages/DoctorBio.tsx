import { useParams } from "react-router-dom";
import { doctorData } from "../data/doctorData";
import NotFound from "./NotFound";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import TeamNav from "../components/TeamNav";
import { seoData } from "../data/seoData";
import Img from "../components/Img";

export default function DoctorBio() {
  const { id } = useParams();
  // We look for the doctor in our data object using the URL ID
  const doctor = doctorData[id as keyof typeof doctorData];

  if (!doctor) return <NotFound />;

  return (
    <section className="py-12 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen">
      <SEO {...seoData[id as keyof typeof doctorData]} />
      <div className="flex flex-col md:flex-row gap-12 md:gap-20">

        {/* Sidebar Navigation */}
        <TeamNav />

        {/* Main Content */}
        <div className="flex-1">
          {/* Quote Section */}
          {doctor.quote && (
            <Reveal>
              <blockquote className="italic text-lg text-gray-700 mb-16 max-w-3xl border-l-4 border-gray-400 pl-6">
                {doctor.quote}
              </blockquote>
            </Reveal>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Profile Side */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit">
              <Reveal>
                <h1 className="text-5xl font-display italic mb-4 text-gray-800">{doctor.name}</h1>
                {'credentials' in doctor && (
                  <p className="text-sm leading-relaxed text-gray-600 mb-4">{doctor.credentials}</p>
                )}
                <p className="text-xs uppercase tracking-[0.3em] text-gray-600 mb-8">{doctor.title}</p>
              </Reveal>
              <div className="aspect-[3/4] bg-gray-100 overflow-hidden border border-gray-200">
                {doctor.image ? (
                  <Img
                    src={doctor.image}
                    alt={`Portrait of ${doctor.name}`}
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600 italic">
                    [Portrait of {doctor.name}]
                  </div>
                )}
              </div>
            </div>

            {/* Bio Side */}
            <div className="lg:col-span-7 space-y-12 pt-12">
              <Reveal>
                <div className="prose prose-lg font-light text-gray-700 leading-loose">
                  <p className="whitespace-pre-line">{doctor.bio}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-gray-200 pt-12">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-700">Education</h2>
                  <ul className="text-sm space-y-2 text-gray-600">
                    {doctor.education.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-700">Professional Affiliations</h2>
                  <ul className="text-sm space-y-2 text-gray-600">
                    {doctor.memberships.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
