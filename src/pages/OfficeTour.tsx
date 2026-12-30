import { useState } from "react";
import Enter from "../components/Enter";
import Reveal from "../components/Reveal";
import SEO from "../components/SEO";
import TeamNav from "../components/TeamNav";
import { seoData } from "../data/seoData";
import Img from "../components/Img";

const officeImages = [
  "/images/office/Moses-001.jpeg",
  "/images/office/Moses-004.jpg",
  "/images/office/Moses-010.jpeg",
  "/images/office/Moses-012.jpeg",
  "/images/office/Moses-017.jpeg",
  "/images/office/Moses-019.jpeg",
  "/images/office/Moses-020.jpeg",
  "/images/office/Moses-021.jpeg",
  "/images/office/Moses-022.jpeg",
  "/images/office/Moses-023.jpeg",
  "/images/office/Moses-024.jpeg",
  "/images/office/Moses-025.jpeg",
  "/images/office/Moses-026.jpg",
  "/images/office/Moses-028.jpeg",
  "/images/office/Moses-031.jpg",
  "/images/office/Moses-033.jpeg",
  "/images/office/Moses-038.jpeg",
  "/images/office/Moses-041.jpeg",
  "/images/office/Moses-043.jpeg",
  "/images/office/Moses-044.jpeg",
  "/images/office/Moses-049.jpeg",
];

export default function OfficeTour() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? officeImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === officeImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto min-h-screen overflow-x-clip">
      <SEO {...seoData.officeTour} />
      <div className="flex flex-col md:flex-row gap-12 md:gap-20">

        {/* Sidebar Navigation */}
        <TeamNav />

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <Reveal>
            <div className="mb-12">
              <h1 className="text-5xl font-display italic mb-4 text-gray-800">Office Tour</h1>
              <p className="text-gray-600 font-light tracking-wide">Take a virtual tour of our modern facilities.</p>
            </div>
          </Reveal>

          {/* Main Image Viewer */}
          <div className="relative mb-6 w-full">
            <div className="aspect-[16/10] bg-gray-100 overflow-hidden border border-gray-200 rounded-lg w-full max-w-full">
                <Enter key={selectedIndex} animation="page-fade" className="w-full h-full">
                <Img
                  src={officeImages[selectedIndex]}
                  alt={`Office photo ${selectedIndex + 1}`}
                  sizes="(min-width: 1280px) 880px, (min-width: 768px) 65vw, 100vw"
                  className="w-full h-full object-cover"
                />
                </Enter>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
              aria-label="Previous image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all"
              aria-label="Next image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
              {selectedIndex + 1} / {officeImages.length}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-3 min-w-max">
              {officeImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 overflow-hidden rounded border-2 transition-all ${
                    selectedIndex === index
                      ? "border-gray-800 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    sizes="80px"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
