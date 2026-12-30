import { Link, useLocation } from "react-router-dom";

const items = [
  { label: "Meet Dr. Thomas-Moses", path: "/our-team/dr-moses" },
  { label: "Meet Dr. Hazeka Kadri", path: "/our-team/dr-hazeka" },
  { label: "Meet The Team", path: "/our-team/staff" },
  { label: "Office Tour", path: "/our-team/office-tour" },
];

export default function TeamNav() {
  const { pathname } = useLocation();
  return (
    <aside className="order-last md:order-first md:w-64 shrink-0">
      <nav aria-label="Our team" className="md:sticky md:top-32 space-y-2">
        <p className="text-[11px] uppercase tracking-[0.3em] text-gray-600 mb-8">Our Team</p>
        {items.map(({ label, path }) => (
          <Link
            key={path}
            to={path}
            aria-current={pathname === path ? "page" : undefined}
            className={`block w-full text-left py-3 text-sm transition-colors border-l-2 pl-4 ${
              pathname === path
                ? "border-gray-800 text-gray-800 font-medium"
                : "border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-800"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
