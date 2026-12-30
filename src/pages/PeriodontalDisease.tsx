import SectionLayout from "../components/SectionLayout";
import SEO from "../components/SEO";
import { periodontalData } from "../data/periodontalData";
import { sectionSeo, seoData } from "../data/seoData";
import { useSection } from "../hooks/useSection";
import NotFound from "./NotFound";
import Img from "../components/Img";

const BASE = "/periodontal-disease";

export default function PeriodontalDisease() {
  const active = useSection(periodontalData);
  if (!active) return <NotFound />;

  return (
    <SectionLayout heading="Periodontal Disease" base={BASE} items={periodontalData} active={active}>
      <SEO {...(active.id === periodontalData[0].id ? seoData.periodontalDisease : sectionSeo(active))} />
      <h1 className="text-5xl font-display italic text-gray-800 mb-8">
        {active.title}
      </h1>

      {/* Regular content with optional side image */}
      {!active.hasAnchors && (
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
              {(active.id === "about-periodontal-disease" || active.id === "preventing-gum-disease") && (
                <>
                  <p className="text-sm font-medium text-gray-700 mt-2">Progression of Gum Disease</p>
                  <a href={active.image} target="_blank" rel="noopener noreferrer" className="text-sm text-amber-700 hover:text-amber-800">
                    Click here for high-res version
                  </a>
                </>
              )}
            </div>
          )}

          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.content}
          </div>

          {/* Video below content if available */}
          {active.video && (
            <div className="mt-8 w-full max-w-md mx-auto">
              <div className="aspect-video overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                <video
                  controls
                  preload="metadata"
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  poster="/videos/periodontal/videoframe_0.png"
                >
                  <source src={active.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          )}

          {/* Clear float */}
          <div className="clear-both"></div>
        </div>
      )}

      {/* Special handling for Mouth-Body Connection with anchors */}
      {active.hasAnchors && (
        <div className="space-y-12">
          {/* Intro content */}
          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.introContent}
          </div>

          {/* Anchor links */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h2 className="text-sm font-medium uppercase tracking-widest text-gray-600 mb-4">
              Jump to Section
            </h2>
            <ul className="space-y-2">
              {active.anchors?.map((anchor: { id: string; label: string }) => (
                <li key={anchor.id}>
                  <a href={`#${anchor.id}`} className="text-gray-700 hover:text-gray-900 underline underline-offset-2 transition-colors text-left">{anchor.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          {active.sections?.map((section: { id: string; title: string; content: string }) => (
            <div key={section.id} id={section.id} className="scroll-mt-28 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-display italic text-gray-800 mb-6">
                {section.title}
              </h2>
              <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
                {section.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionLayout>
  );
}
