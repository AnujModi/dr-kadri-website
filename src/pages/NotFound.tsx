import { Link } from "react-router-dom";
import Img from "../components/Img";
import SEO from "../components/SEO";
import { practice } from "../data/practice";
import { seoData } from "../data/seoData";

export default function NotFound() {

  return (
    <>
      <SEO {...seoData.notFound} noindex />

      <section
        className="
          relative
          min-h-[70vh]
          overflow-hidden
          flex
          items-center
          justify-center
          px-8
          py-20
          text-center
          text-white
        "
        style={{
          background:
            "linear-gradient(135deg, #0b2f3a 0%, #155463 45%, #06232d 100%)",
          fontFamily: "var(--font-sans)",
        }}
      >
        {/* Diagonal glowing line */}
        <div
          className="
            absolute
            inset-0
            pointer-events-none
          "
          style={{
            background:
              "linear-gradient(135deg, transparent 42%, rgba(127,227,238,0.35) 49%, transparent 56%)",
          }}
        />

        {/* Soft glow */}
        <div
          className="
            absolute
            -top-40
            -right-40
            h-96
            w-96
            rounded-full
            pointer-events-none
          "
          style={{
            background:
              "radial-gradient(circle, rgba(127,227,238,0.18), transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-xl">

          <Img
            zoom={false}
            src="/images/logo.jpeg"
            alt=""
            sizes="120px"
            className="
              h-20
              w-auto
              mx-auto
              mb-8
              rounded-lg
              shadow-xl
            "
          />

          <div
            className="
              text-[5.5rem]
              leading-none
              mb-4
            "
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              color: "#7fe3ee",
            }}
          >
            404
          </div>

          <h1
            className="
              text-3xl
              md:text-4xl
              mb-5
            "
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
            }}
          >
            We couldn&apos;t find that page
          </h1>

          <p
            className="
              max-w-md
              mx-auto
              mb-10
              leading-relaxed
            "
            style={{
              color: "#e6f6f8",
              fontWeight: 300,
            }}
          >
            The page may have moved or no longer exists.
            Let&apos;s get you back to a healthy smile.
          </p>

          <Link to="/" className="inline-block px-8 py-3 text-sm font-medium uppercase tracking-[0.25em] border border-white/80 transition-colors hover:bg-white hover:text-[#123b45]">
            Return Home
          </Link>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[["/surgical-procedures", "Procedures"], ["/patient-info", "Patient information"], ["/our-team", "Our team"], ["/contact", "Contact"]].map(([path, label]) => (
              <li key={path}><Link to={path} className="inline-block py-1 underline underline-offset-4">{label}</Link></li>
            ))}
          </ul>
          <p className="mt-8">
            Need help now? Call <a href={practice.phoneHref} className="underline underline-offset-4">{practice.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
