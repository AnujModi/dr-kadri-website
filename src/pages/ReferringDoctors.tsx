import { Link } from "react-router-dom";
import SectionLayout from "../components/SectionLayout";
import SEO from "../components/SEO";
import { referringData } from "../data/referringData";
import { sectionPath } from "../data/sections";
import { sectionSeo, seoData } from "../data/seoData";
import { useSection } from "../hooks/useSection";
import NotFound from "./NotFound";

const BASE = "/referring-doctors";

interface SectionLink {
  id?: string;
  label?: string;
  url?: string;
}

interface PdfLink {
  url: string;
  label: string;
}

interface Section {
  id: string;
  title: string;
  content: string;
  links?: SectionLink[];
  pdfLink?: PdfLink;
}

interface TabData {
  id: string;
  title: string;
  hasLinks?: boolean;
  hasSections?: boolean;
  isParent?: boolean;
  parent?: string;
  introContent?: string;
  links?: SectionLink[];
  sections?: Section[];
}

export default function ReferringDoctors() {
  const active = useSection<TabData>(referringData);
  if (!active) return <NotFound />;

  return (
    <SectionLayout heading="Referring" subheading="Doctors" base={BASE} items={referringData} active={active}>
      <SEO {...(active.id === referringData[0].id ? seoData.referringDoctors : sectionSeo(active))} />
      <h1 className="text-5xl font-display italic text-gray-800 mb-8">
        {active.title}
      </h1>

      {/* Treatment Methods with Links */}
      {active.hasLinks && (
        <div className="space-y-8">
          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.introContent}
          </div>

          <ul className="space-y-2 pl-4">
            {active.links?.map((link) => (
              <li key={link.id} className="list-disc list-inside">
                <Link to={sectionPath(BASE, referringData, link.id!)} className="text-amber-700 hover:text-amber-800 underline underline-offset-2 transition-colors">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pages with Sections */}
      {active.hasSections && (
        <div className="relative">
          {/* Intro content */}
          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.introContent}
          </div>

          {/* Sections */}
          {active.sections?.map((section) => (
            <div key={section.id} className="mt-8">
              {section.title && (
                <h2 className="text-2xl font-display italic text-amber-800 mb-4">
                  {section.title}
                </h2>
              )}

              {section.content && (
                <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line mb-4">
                  {section.content}
                </div>
              )}

              {/* PDF Link for Referral Form */}
              {section.pdfLink && (
                <div className="my-6">
                  <a
                    href={section.pdfLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-medium"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {section.pdfLink.label}
                  </a>
                </div>
              )}

              {/* External Links for Links of Interest */}
              {section.links && section.links.length > 0 && (
                <ul className="space-y-2 mb-6">
                  {section.links.map((link, idx) => (
                    <li key={idx}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-700 hover:text-amber-800 underline underline-offset-2 transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </SectionLayout>
  );
}
