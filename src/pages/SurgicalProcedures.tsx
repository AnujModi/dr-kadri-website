import { useState } from "react";
import { Link } from "react-router-dom";
import ImplantPresentation from "../components/ImplantPresentation";
import SectionLayout from "../components/SectionLayout";
import ArticleVideo from "../components/ArticleVideo";
import SEO from "../components/SEO";
import { surgicalData } from "../data/surgicalData";
import { sectionPath } from "../data/sections";
import { sectionSeo, seoData } from "../data/seoData";
import { useSection } from "../hooks/useSection";
import NotFound from "./NotFound";
import Img from "../components/Img";

const BASE = "/surgical-procedures";

interface ImageWithLabel {
  src: string;
  label: string;
}

interface ImageSet {
  title?: string;
  images: ImageWithLabel[];
}

interface Subsection {
  title: string;
  content: string;
  image?: string;
  images?: string[];
  imageSet?: ImageSet;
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
  imageSet?: ImageSet;
  video?: string;
  hasLinks?: boolean;
  hasSections?: boolean;
  isParent?: boolean;
  parent?: string;
  introContent?: string;
  content?: string;
  links?: SectionLink[];
  sections?: Section[];
}

export default function SurgicalProcedures() {
  const active = useSection<TabData>(surgicalData);
  const [presentationOpen, setPresentationOpen] = useState(false);
  if (!active) return <NotFound />;

  return (
    <SectionLayout heading="Surgical" subheading="Procedures" base={BASE} items={surgicalData} active={active}>
      <SEO {...(active.id === surgicalData[0].id ? seoData.surgical : sectionSeo(active))} />
      {presentationOpen && <ImplantPresentation onClose={() => setPresentationOpen(false)} />}
      <h1 className="text-5xl font-display italic text-gray-800 mb-8">
        {active.title}
      </h1>

      {/* Treatment Methods with Links */}
      {active.hasLinks && (
        <div className="space-y-8">
          <div className="text-gray-700 font-light leading-loose text-lg whitespace-pre-line">
            {active.introContent}
          </div>

          {/* Image if available */}
          {active.id === "dental-implants" && active.image ? (
            <button type="button" onClick={() => setPresentationOpen(true)}
              aria-haspopup="dialog" aria-label="Open dental implants presentation"
              className="block my-6 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 hover:opacity-90">
              <span className="block overflow-hidden w-fit max-w-full rounded-lg border border-gray-200 shadow-sm">
              <Img src={active.image} alt="Dental Implants Presentation" sizes="(min-width: 768px) 256px, 192px"
                className="block max-w-full" />
              </span>
              <span className="block mt-2 text-sm underline">Watch presentation</span>
            </button>
          ) : active.image && (
            <div className="my-6">
              <div className="overflow-hidden w-full max-w-xs rounded-lg border border-gray-200 shadow-sm">
              <Img
                src={active.image}
                alt={active.title}
                sizes="(min-width: 768px) 256px, 192px"
                className="block w-full"
              />
              </div>
            </div>
          )}

          <ul className="space-y-2 pl-4">
            {active.links?.map((link) => (
              <li key={link.id} className="list-disc list-inside">
                <Link to={sectionPath(BASE, surgicalData, link.id)} className="text-amber-700 hover:text-amber-800 underline underline-offset-2 transition-colors">{link.label}</Link>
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
                <ArticleVideo src={active.video} title={`${active.title} video`} />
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
                <div key={idx} className="mb-6">
                  <p className="text-gray-700 font-light leading-loose text-lg mb-3">
                    <span className="font-medium text-gray-800">{subsection.title}</span>{" "}
                    {subsection.content}
                  </p>
                  {subsection.image && (
                    <div className="my-4">
                      <div className="overflow-hidden w-full max-w-sm rounded-lg border border-gray-200 shadow-sm">
                      <Img
                        src={subsection.image}
                        alt={subsection.title}
                        sizes="(min-width: 768px) 256px, 192px"
                        className="block w-full"
                      />
                      </div>
                    </div>
                  )}
                  {subsection.images && subsection.images.length > 0 && (
                    <div className="my-4 flex flex-wrap gap-4">
                      {subsection.images.map((imgSrc, imgIdx) => (
                        <div key={imgIdx} className="flex-1 min-w-[150px] max-w-[200px]">
                          <div className="overflow-hidden w-full rounded-lg border border-gray-200 shadow-sm">
                          <Img
                            src={imgSrc}
                            alt={`${subsection.title} step ${imgIdx + 1}`}
                            sizes="(min-width: 768px) 256px, 192px"
                            className="block w-full"
                          />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {subsection.imageSet && (
                    <div className="my-4">
                      {subsection.imageSet.title && (
                        <h3 className="text-sm font-medium text-gray-600 mb-3">{subsection.imageSet.title}</h3>
                      )}
                      <div className="flex flex-wrap gap-4">
                        {subsection.imageSet.images.map((img, imgIdx) => (
                          <div key={imgIdx} className="flex flex-col items-center flex-1 min-w-[150px] max-w-[200px]">
                            <div className="overflow-hidden w-full rounded-lg border border-gray-200 shadow-sm mb-2">
                            <Img
                              src={img.src}
                              alt={img.label}
                              sizes="(min-width: 768px) 256px, 192px"
                              className="block w-full"
                            />
                            </div>
                            <span className="text-xs text-gray-600 font-medium">{img.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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

              {/* Image set with labels after first section */}
              {sectionIdx === 0 && active.imageSet && (
                <div className="my-8">
                  {active.imageSet.title && (
                    <h3 className="text-lg font-medium text-gray-700 mb-4">{active.imageSet.title}</h3>
                  )}
                  <div className="flex flex-wrap justify-center gap-6">
                    {active.imageSet.images.map((img, imgIdx) => (
                      <div key={imgIdx} className="flex flex-col items-center max-w-[180px]">
                        <div className="overflow-hidden w-full rounded-lg border border-gray-200 shadow-sm mb-2">
                        <Img
                          src={img.src}
                          alt={img.label}
                          sizes="(min-width: 768px) 256px, 192px"
                          className="block w-full"
                        />
                        </div>
                        <span className="text-sm text-gray-600 font-medium text-center">{img.label}</span>
                      </div>
                    ))}
                  </div>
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
