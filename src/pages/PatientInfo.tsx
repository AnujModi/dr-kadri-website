import FaqList from "../components/FaqList";
import SectionLayout from "../components/SectionLayout";
import SEO from "../components/SEO";
import { faqs } from "../data/faq";
import { faqSchema } from "../data/schema";
import { patientInfo } from "../data/patientInfo";
import { sectionSeo, seoData } from "../data/seoData";
import { useSection } from "../hooks/useSection";
import NotFound from "./NotFound";
import Img from "../components/Img";

const BASE = "/patient-info";
const FAQ_ID = "frequently-asked-questions";

export default function PatientInfo() {
  const active = useSection(patientInfo);
  if (!active) return <NotFound />;

  return (
    <SectionLayout heading="Patient Information" base={BASE} items={patientInfo} active={active}>
      <SEO {...(active.id === patientInfo[0].id ? seoData.patientInfo : sectionSeo(active))} schema={active.id === FAQ_ID ? [faqSchema(faqs)] : undefined} />
      <h1 className="text-5xl font-display italic text-gray-800 mb-8">
        {active.title}
      </h1>

      {/* Content with optional side image */}
      <div className="relative">
        {/* Image floated to the right */}
        {active.image && (
          <div className="float-right ml-6 mb-4 w-48 md:w-64 overflow-hidden rounded-lg border border-gray-200 shadow-sm">
            <Img
              src={active.image}
              alt={active.title}
              sizes="(min-width: 768px) 256px, 192px"
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
          {active.content}
        </div>

        {/* Clear float */}
        <div className="clear-both"></div>
      </div>

      {active.id === FAQ_ID && <FaqList items={faqs} />}

      {/* Downloadable Forms */}
      {active.forms && (
        <div className="space-y-3 pt-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-gray-600 mb-4">
            Download Forms
          </h2>
          <ul className="space-y-3">
            {active.forms.map((form: { name: string; file: string }, index: number) => (
              <li key={index}>
                <a
                  href={form.file}
                  download
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors group"
                >
                  <svg
                    className="w-5 h-5 text-gray-600 group-hover:text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span className="underline underline-offset-2">{form.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </SectionLayout>
  );
}
