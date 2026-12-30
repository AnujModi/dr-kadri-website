import { Link } from "react-router-dom";
import { practice } from "../data/practice";

/** Keeps calling and booking one tap away on phones. */
export default function MobileActionBar() {
  return (
    <div role="group" aria-label="Quick contact" className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] text-sm font-medium">
      <a href={practice.phoneHref} className="flex min-h-14 items-center justify-center text-gray-900">Call now</a>
      <Link to="/contact#appointment" className="flex min-h-14 items-center justify-center bg-gray-900 text-white">Request appointment</Link>
    </div>
  );
}
