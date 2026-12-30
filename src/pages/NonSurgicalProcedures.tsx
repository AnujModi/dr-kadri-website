import { Link } from "react-router-dom";
import SectionLayout from "../components/SectionLayout";
import SEO from "../components/SEO";
import { nonSurgicalData } from "../data/nonSurgicalData";
import { sectionPath } from "../data/sections";
import { sectionSeo, seoData } from "../data/seoData";
import { useSection } from "../hooks/useSection";
import NotFound from "./NotFound";
import Img from "../components/Img";

const BASE = "/non-surgical-procedures";

interface Subsection {
  title: string;
  content: string;
}

interface Section {
  id: string;
  title: string;
  content: string;
  subsections?: Subsection[];
}

interface SectionLink {
  id: string;
  label: string;
}

interface TabData {
  id: string;
  title: string;
  image?: string;
  images?: string[];
  video?: string;
  hasLinks?: boolean;
  hasSections?: boolean;
  introContent?: string;
  content?: string;
  links?: SectionLink[];
  sections?: Section[];
}

export default function NonSurgicalProcedures() {
  const active = useSection<TabData>(nonSurgicalData);
  if (!active) return <NotFound />;

  return (
    <SectionLayout heading="Non-Surgical" subheading="Procedures" base={BASE} items={nonSurgicalData} active={active}>
      <SEO {...(active.id === nonSurgicalData[0].id ? seoData.nonSurgical : sectionSeo(active))} />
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
                <Link to={sectionPath(BASE, nonSurgicalData, link.id)} className="text-amber-700 hover:text-amber-800 underline underline-offset-2 transition-colors">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pages with Sections */}
      {active.hasSections && (
        <div className="relative">
          {/* Image floated to the right */}
          {active.image && (
            <div className="float-right ml-6 mb-4 w-48 md:w-64">
              <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                <Img
                  src={active.image}
                  alt={active.title}
                  sizes="(min-width: 768px) 256px, 192px"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}

          {/* Intro content */}
          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.introContent}
          </div>

          {/* Clear float before video */}
          <div className="clear-both"></div>

          {/* Video if available */}
          {active.video && (
            <div className="my-8 w-full max-w-lg mx-auto">
              <div className="aspect-video overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                <video
                  controls
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={active.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          )}

          {/* Sections */}
          {active.sections?.map((section, sectionIdx) => (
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

              {/* Subsections */}
              {section.subsections?.map((subsection, idx) => (
                <div key={idx} className="mb-4">
                  <p className="text-gray-700 font-light leading-loose text-lg">
                    <span className="font-medium text-gray-800">{subsection.title}</span>{" "}
                    {subsection.content}
                  </p>
                </div>
              ))}

              {/* Images grid after first section (for scaling/root planing) */}
              {sectionIdx === 0 && active.images && active.images.length > 0 && (
                <div className="my-8 flex justify-center gap-4">
                  {active.images.map((imgSrc, imgIdx) => (
                    <div key={imgIdx} className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                      <Img
                        src={imgSrc}
                        alt={`${active.title} illustration ${imgIdx + 1}`}
                        sizes="(min-width: 768px) 256px, 192px"
                        className="w-auto h-40 md:h-48 object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Clear float */}
          <div className="clear-both"></div>
        </div>
      )}

      {/* Simple content pages */}
      {!active.hasLinks && !active.hasSections && active.content && (
        <div className="relative">
          {active.image && (
            <div className="float-right ml-6 mb-4 w-48 md:w-64">
              <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                <Img
                  src={active.image}
                  alt={active.title}
                  sizes="(min-width: 768px) 256px, 192px"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}

          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.content}
          </div>

          <div className="clear-both"></div>
        </div>
      )}
    </SectionLayout>
  );
}
