import { practice } from "../data/practice";

export default function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a href={practice.instagramUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 py-1 hover:underline underline-offset-4 ${className}`}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span><span className="sr-only">Instagram: </span>{practice.instagramHandle}<span className="sr-only"> (opens in a new tab)</span></span>
    </a>
  );
}
