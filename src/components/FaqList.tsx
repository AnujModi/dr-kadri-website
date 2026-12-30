import type { Faq } from "../data/faq";

/** Native accordion: keyboard accessible, and the answers are always in the HTML. */
export default function FaqList({ items, preview = false }: { items: Faq[]; preview?: boolean }) {
  const Heading = preview ? "h3" : "h2";
  return (
    <div className="border-t border-gray-200">
      {items.map(({ question, answer, summary }) => (
        <details key={question} className="group border-b border-gray-200">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-gray-800 [&::-webkit-details-marker]:hidden">
            <Heading className="text-lg font-medium">{question}</Heading>
            <svg aria-hidden="true" className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="pb-6 text-gray-700 leading-relaxed whitespace-pre-line">{preview ? summary : answer}</p>
        </details>
      ))}
    </div>
  );
}
